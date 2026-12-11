import { supabase } from './supabase';

// Pass 4: uploads go to Supabase Storage instead of base64 data URLs in
// localStorage. The exported `fileToDataUrl` name/signature is preserved so
// existing editors (not yet rewired) keep working unchanged: they pass a File
// plus the same { maxWidth, maxHeight, quality, mimeType } options and still
// receive a single string — now a public Storage URL (default bucket) or the
// storage path (private bucket) instead of a data URL. Callers already
// try/catch, and upload failures now reject like unreadable files did.

export type StorageBucketId = 'public-images' | 'private-images';

interface ImageProcessOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  mimeType?: 'image/jpeg' | 'image/png' | 'image/webp';
  /** Target bucket. Defaults to 'public-images'; 'private-images' returns the file path. */
  bucket?: StorageBucketId;
  /** Folder prefix inside the bucket. Defaults to 'uploads'. */
  pathPrefix?: string;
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

function buildStoragePath(file: File, mimeType: string, pathPrefix: string): string {
  const base = sanitizeSegment(file.name.replace(/\.[^.]+$/, '')) || 'image';
  const ext = MIME_EXTENSIONS[mimeType] ?? 'jpg';
  const prefix = sanitizeSegment(pathPrefix) || 'uploads';
  const unique = `${Date.now()}-${crypto.randomUUID()}`;
  return `${prefix}/${unique}-${base}.${ext}`;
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
            resolve({ blob: file, mimeType: file.type || mimeType });
            return;
          }

          if (mimeType === 'image/jpeg') {
            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, width, height);
          }
          context.drawImage(image, 0, 0, width, height);
          canvas.toBlob(
            (blob) => {
              // Fall back to the original file if canvas encoding fails.
              resolve(blob ? { blob, mimeType } : { blob: file, mimeType: file.type || mimeType });
            },
            mimeType,
            options.quality ?? 0.82,
          );
        } catch {
          // Fall back to uploading the original file if canvas processing fails.
          resolve({ blob: file, mimeType: file.type || mimeType });
        }
      };

      image.src = source;
    };

    reader.readAsDataURL(file);
  });
}

export function getPublicUrl(bucket: StorageBucketId, path: string): string {
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

/**
 * Upload a processed image to Storage.
 * Returns the bucket, storage path, and (for the public bucket) a public URL.
 * Requires a signed-in admin session for bucket writes (0011 policies);
 * the secret key bypasses them server-side only.
 */
export async function uploadImage(
  file: File,
  options: ImageProcessOptions = {},
): Promise<{ bucket: StorageBucketId; path: string; publicUrl: string }> {
  const bucket = options.bucket ?? 'public-images';
  const { blob, mimeType } = await processImageToBlob(file, options);
  const path = buildStoragePath(file, mimeType, options.pathPrefix ?? 'uploads');

  const { error } = await supabase.storage.from(bucket).upload(path, blob, {
    contentType: mimeType,
    upsert: false,
  });
  if (error) {
    throw new Error(`Image upload failed: ${error.message}`);
  }

  return { bucket, path, publicUrl: getPublicUrl(bucket, path) };
}

/**
 * Backwards-compatible entry point used by existing editors.
 * Despite the historical name it no longer returns a data URL: it uploads to
 * Storage and returns the public URL (public bucket, the default) or the
 * storage path (private bucket), so existing <img src> usage keeps working.
 */
export async function fileToDataUrl(
  file: File,
  options: ImageProcessOptions = {},
): Promise<string> {
  const { bucket, path, publicUrl } = await uploadImage(file, options);
  return bucket === 'private-images' ? path : publicUrl;
}
