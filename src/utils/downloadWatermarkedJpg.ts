import { PhotoPoemItem } from '../data/photos';

function slugifyFilename(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Renders the photograph onto an offscreen canvas, adds a subtle editorial
 * "EthixAIM" signature strip at the bottom, and triggers a clean .jpg download.
 */
export async function downloadPhotoAsWatermarkedJpg(
  photo: PhotoPoemItem,
  lang: 'en' | 'fr',
  proGrading: boolean
): Promise<void> {
  const img = await loadImage(photo.image);
  const naturalW = img.naturalWidth || 1600;
  const naturalH = img.naturalHeight || 1200;

  // Keep full crisp resolution while capping extreme sizes for mobile memory safety
  const maxDimension = 2600;
  const scale = Math.min(1, maxDimension / Math.max(naturalW, naturalH));
  const width = Math.round(naturalW * scale);
  const height = Math.round(naturalH * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // Dark canvas base before drawing JPEG
  ctx.fillStyle = '#0a0b0a';
  ctx.fillRect(0, 0, width, height);

  // Apply pro grading filter if supported and enabled
  if (proGrading && photo.proFilter && 'filter' in ctx) {
    ctx.filter = photo.proFilter;
  }
  ctx.drawImage(img, 0, 0, width, height);
  ctx.filter = 'none';

  // Subtle dark bottom gradient so the "EthixAIM" signature is always crisp and legible
  const bandHeight = Math.max(54, Math.round(height * 0.11));
  const gradient = ctx.createLinearGradient(0, height - bandHeight * 1.45, 0, height);
  gradient.addColorStop(0, 'rgba(8, 9, 8, 0)');
  gradient.addColorStop(0.55, 'rgba(8, 9, 8, 0.42)');
  gradient.addColorStop(1, 'rgba(8, 9, 8, 0.82)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, height - bandHeight * 1.45, width, bandHeight * 1.45);

  // Refined bottom typography: "EthixAIM" centered cleanly at the bottom
  const fontSize = Math.max(20, Math.round(Math.min(width, height) * 0.036));
  const bottomPadding = Math.max(18, Math.round(bandHeight * 0.34));

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${fontSize}px Georgia, "Playfair Display", "Times New Roman", serif`;

  // Soft shadow for crisp contrast on any photograph
  ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
  ctx.shadowBlur = Math.max(6, Math.round(fontSize * 0.25));
  ctx.shadowOffsetY = 2;

  // Hairline decorative bars flanking "EthixAIM"
  const label = 'EthixAIM';
  const textWidth = ctx.measureText(label).width;
  const barWidth = Math.max(16, Math.round(fontSize * 0.9));
  const barGap = Math.max(10, Math.round(fontSize * 0.45));
  const centerX = width / 2;
  const baselineY = height - bottomPadding;
  const barY = baselineY - Math.round(fontSize * 0.32);

  ctx.fillStyle = '#f5b700';
  ctx.fillRect(centerX - textWidth / 2 - barGap - barWidth, barY, barWidth, Math.max(1.5, fontSize * 0.05));
  ctx.fillRect(centerX + textWidth / 2 + barGap, barY, barWidth, Math.max(1.5, fontSize * 0.05));

  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.fillText(label, centerX, baselineY);
  ctx.restore();

  const rawTitle = lang === 'fr' ? photo.titleFr : photo.titleEn;
  const slug = slugifyFilename(rawTitle) || photo.id;
  const fileName = `EthixAIM-${slug}.jpg`;

  const triggerDownload = (url: string, shouldRevoke: boolean) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (shouldRevoke) {
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    }
  };

  await new Promise<void>((resolve, reject) => {
    if (canvas.toBlob) {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            try {
              const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
              triggerDownload(dataUrl, false);
              resolve();
            } catch (err) {
              reject(err);
            }
            return;
          }
          const objectUrl = URL.createObjectURL(blob);
          triggerDownload(objectUrl, true);
          resolve();
        },
        'image/jpeg',
        0.94
      );
    } else {
      try {
        const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
        triggerDownload(dataUrl, false);
        resolve();
      } catch (err) {
        reject(err);
      }
    }
  });
}
