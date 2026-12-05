import { existsSync, readFileSync, statSync } from 'fs';
import { join } from 'path';
import type { IncomingMessage, ServerResponse } from 'http';

/** The landing page's recorded tour. The files live in packages/mcp/media,
 * next to dist/, so the Docker image (which copies packages/mcp) has them. */
export const MEDIA: Record<string, { file: string; type: string }> = {
  '/demo.mp4': { file: 'demo.mp4', type: 'video/mp4' },
  '/demo-poster.jpg': { file: 'demo-poster.jpg', type: 'image/jpeg' },
};

const MEDIA_DIR = join(__dirname, '..', 'media');

/** Parse a single "bytes=a-b" range against a file of `size` bytes. */
export function parseRange(header: string | undefined, size: number): { start: number; end: number } | null | 'invalid' {
  if (!header) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (m[1] === '' && m[2] === '')) return 'invalid';
  let start: number, end: number;
  if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; }
  else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
  if (start > end || start >= size) return 'invalid';
  return { start, end };
}

/** Serve a media file, with range support so browsers can seek and Safari plays it. */
export function serveMedia(path: string, req: IncomingMessage, res: ServerResponse): boolean {
  const entry = MEDIA[path];
  if (!entry) return false;
  const full = join(MEDIA_DIR, entry.file);
  if (!existsSync(full)) { res.writeHead(404); res.end(); return true; }
  const size = statSync(full).size;
  const headers = { 'Content-Type': entry.type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=86400' };
  const range = parseRange(req.headers.range, size);
  if (range === 'invalid') { res.writeHead(416, { 'Content-Range': `bytes */${size}` }); res.end(); return true; }
  const body = readFileSync(full);
  if (range) {
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${range.start}-${range.end}/${size}`, 'Content-Length': range.end - range.start + 1 });
    res.end(req.method === 'HEAD' ? undefined : body.subarray(range.start, range.end + 1));
  } else {
    res.writeHead(200, { ...headers, 'Content-Length': size });
    res.end(req.method === 'HEAD' ? undefined : body);
  }
  return true;
}
