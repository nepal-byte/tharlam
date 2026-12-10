interface ImageProcessOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  mimeType?: 'image/jpeg' | 'image/png' | 'image/webp';
}

/**
 * Reads an image file and returns a resized/compressed data URL.
 * Keeping uploads small matters because this app stores everything in
 * localStorage, which has a limited quota.
 */
export function fileToDataUrl(file: File, options: ImageProcessOptions = {}): Promise<string> {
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

        try {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext('2d');

          if (!context) {
            resolve(source);
            return;
          }

          const mimeType = options.mimeType ?? 'image/jpeg';
          if (mimeType === 'image/jpeg') {
            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, width, height);
          }
          context.drawImage(image, 0, 0, width, height);
          resolve(canvas.toDataURL(mimeType, options.quality ?? 0.82));
        } catch {
          // Fall back to the original data URL if canvas processing fails.
          resolve(source);
        }
      };

      image.src = source;
    };

    reader.readAsDataURL(file);
  });
}
