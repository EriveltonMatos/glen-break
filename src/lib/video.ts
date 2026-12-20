export type VideoSource =
  | { kind: 'youtube'; id: string }
  | { kind: 'file'; src: string }
  | { kind: 'link'; href: string };

/** Descobre se o link é YouTube, arquivo de vídeo (.mp4) ou outro site. */
export function parseVideo(url: string): VideoSource {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { kind: 'youtube', id: yt[1] };
  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) return { kind: 'file', src: url };
  return { kind: 'link', href: url };
}
