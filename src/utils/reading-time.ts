import type { PortableTextBlock } from 'emdash';

export function getReadingTime(blocks: PortableTextBlock[] | undefined): number {
  if (!blocks || blocks.length === 0) return 1;

  let wordCount = 0;
  for (const block of blocks) {
    if (block._type === 'block' && 'children' in block && Array.isArray(block.children)) {
      for (const child of block.children) {
        if ('text' in child && typeof child.text === 'string') {
          const words = child.text.trim().split(/\s+/).filter(Boolean);
          wordCount += words.length;
        }
      }
    }
  }

  return Math.max(1, Math.ceil(wordCount / 220));
}

export function getMediaUrl(img: unknown, origin: string): string | undefined {
  if (!img || typeof img !== 'object') return undefined;
  const image = img as Record<string, unknown>;
  if (typeof image.src === 'string' && image.src) {
    return image.src.startsWith('http') ? image.src : `${origin}${image.src}`;
  }
  const meta = image.meta as Record<string, unknown> | undefined;
  const storageKey =
    (typeof meta?.storageKey === 'string' ? meta.storageKey : undefined) ||
    (typeof image.id === 'string' ? image.id : undefined);
  if (storageKey) {
    return `${origin}/_emdash/api/media/file/${storageKey}`;
  }
  return undefined;
}
