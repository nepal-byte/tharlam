// Image uploads go to Cloudinary via unsigned upload (no API secret in the
// browser — the upload preset is the only credential, and both env vars below
// are public-by-design VITE_* values).
//
// The exported `fileToDataUrl` name/signature is preserved so existing
// editors keep working unchanged: they pass a File plus the same
// { maxWidth, maxHeight, quality, mimeType } options and still receive a
// single string — now a Cloudinary `secure_url` instead of a Supabase
// Storage URL. Callers already try/catch, and upload failures reject like
// unreadable files did.
//
// Required env vars (admin/.env.local locally, Vercel env in production):
//   VITE_CLOUDINARY_CLOUD_NAME    e.g. the cloud name from Cloudinary Dashboard
//   VITE_CLOUDINARY_UPLOAD_PRESET unsigned preset name (e.g. "tharlam")
// Every upload lands in the `tharlam-school` asset folder.

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

if (
  !cloudName ||
  !uploadPreset ||
  cloudName.includes('placeholder') ||
  uploadPreset.includes('placeholder')
) {
  throw new Error(
    'Missing/invalid Cloudinary env vars: set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET for this environment (see README "Image uploads (Cloudinary)" section).',
  );
}

const CLOUDINARY_FOLDER = 'tharlam-school';

interface ImageProcessOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  mimeType?: 'image/jpeg' | 'image/png' | 'image/webp';
}

const MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

function sanitizeSegment(value: string): string {
  return value
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .replace(/[^a-zA-Z0-9._/-]+/g, '-')
    .replace(/\.\./g, '.');
}

function buildUploadFilename(file: File, mimeType: string): string {
  const base = sanitizeSegment(file.name.replace(/\.[^.]+$/, '')) || 'image';
  const ext = MIME_EXTENSIONS[mimeType] ?? 'jpg';
  const unique = `${Date.now()}-${crypto.randomUUID()}`;
  return `${unique}-${base}.${ext}`;
}

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

/**
 * Reject non-images and oversized files up front (Batch D2). Previously,
 * canvas failures fell back to uploading the RAW original file — potentially
 * huge or a non-image — which is now an error instead.
 */
function validateImageFile(file: File): void {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (PNG, JPG, GIF or WEBP).');
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('That image is too large. The maximum size is 10MB.');
  }
}

/** Resize/compress via canvas (same processing as the old data-URL flow), yielding a Blob. */
function processImageToBlob(file: File, options: ImageProcessOptions): Promise<{ blob: Blob; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('The image could not be read.'));
    reader.onload = () => {
      const source = String(reader.result);
      const image = new Image();

      image.onerror = () => reject(new Error('The image format is not supported.'));
      image.onload = () => {
        const maxWidth = options.maxWidth ?? 1200;
        const maxHeight = options.maxHeight ?? 1200;
        const scale = Math.min(1, maxWidth / image.width, maxHeight / image.height);
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const mimeType = options.mimeType ?? 'image/jpeg';

        try {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext('2d');

          if (!context) {
            reject(new Error('Image processing is not available in this browser. Please try another image.'));
            return;
          }

          if (mimeType === 'image/jpeg') {
            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, width, height);
          }
          context.drawImage(image, 0, 0, width, height);
          canvas.toBlob(
            (blob) => {
              if (blob) resolve({ blob, mimeType });
              else reject(new Error('The image could not be processed. Please try another image.'));
            },
            mimeType,
            options.quality ?? 0.82,
          );
        } catch {
          reject(new Error('The image could not be processed. Please try another image.'));
        }
      };

      image.src = source;
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Upload a processed image to Cloudinary (unsigned upload).
 * Returns the public_id and the secure_url of the uploaded asset.
 */
export async function uploadImage(
  file: File,
  options: ImageProcessOptions = {},
): Promise<{ publicId: string; publicUrl: string }> {
  validateImageFile(file);
  const { blob, mimeType } = await processImageToBlob(file, options);

  const formData = new FormData();
  formData.append('file', blob, buildUploadFilename(file, mimeType));
  formData.append('upload_preset', uploadPreset);
  formData.append('folder', CLOUDINARY_FOLDER);

  let response: Response;
  try {
    response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: formData,
    });
  } catch (error) {
    throw new Error(
      `Image upload failed: could not reach Cloudinary (${error instanceof Error ? error.message : String(error)})`,
    );
  }

  const payload = (await response.json().catch(() => null)) as {
    secure_url?: unknown;
    public_id?: unknown;
    error?: { message?: unknown };
  } | null;

  const secureUrl = typeof payload?.secure_url === 'string' ? payload.secure_url : '';
  if (!response.ok || !secureUrl) {
    const detail =
      typeof payload?.error?.message === 'string'
        ? payload.error.message
        : `HTTP ${response.status}`;
    throw new Error(`Image upload failed: ${detail}`);
  }

  return {
    publicId: typeof payload?.public_id === 'string' ? payload.public_id : '',
    publicUrl: secureUrl,
  };
}

/**
 * Backwards-compatible entry point used by existing editors.
 * Despite the historical name it no longer returns a data URL: it uploads to
 * Cloudinary and returns the asset's secure_url, so existing <img src> usage
 * (and DB persistence of the URL string) keeps working unchanged.
 */
export async function fileToDataUrl(
  file: File,
  options: ImageProcessOptions = {},
): Promise<string> {
  const { publicUrl } = await uploadImage(file, options);
  return publicUrl;
}
