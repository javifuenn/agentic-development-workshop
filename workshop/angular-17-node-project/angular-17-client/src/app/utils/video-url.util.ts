/** Normalize YouTube / generic URLs to a value suitable for iframe [src]. */
export function toVideoEmbedSrc(input: string): string {
  const trimmed = (input || '').trim();
  if (!trimmed) {
    return '';
  }
  if (trimmed.includes('youtube.com/embed/')) {
    return trimmed;
  }
  const youtuBe = trimmed.match(/youtu\.be\/([^?&]+)/);
  if (youtuBe) {
    return `https://www.youtube.com/embed/${youtuBe[1]}`;
  }
  const watch = trimmed.match(/[?&]v=([^&]+)/);
  if (watch) {
    return `https://www.youtube.com/embed/${watch[1]}`;
  }
  return trimmed;
}
