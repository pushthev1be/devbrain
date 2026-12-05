import { describe, it, expect } from 'vitest';
import { existsSync } from 'fs';
import { join } from 'path';
import { MEDIA, parseRange } from './media';
import { HTML_LANDING } from './landing';
import { checkRequest } from './httpGuard';

describe('landing page media', () => {
  it('ships every media file', () => {
    for (const { file } of Object.values(MEDIA)) expect(existsSync(join(__dirname, '..', 'media', file))).toBe(true);
  });
  it('the landing page embeds the video and its poster', () => {
    expect(HTML_LANDING).toContain('src="/demo.mp4"');
    expect(HTML_LANDING).toContain('poster="/demo-poster.jpg"');
  });
  it('media is served without a token, like the landing page', () => {
    const exposed = { host: '0.0.0.0', token: 'secret' };
    for (const path of Object.keys(MEDIA)) {
      expect(checkRequest({ method: 'GET', path, headers: { host: 'devbrain.example.com' } }, exposed)).toBeNull();
    }
  });
});

describe('parseRange', () => {
  it('handles open, closed and suffix ranges', () => {
    expect(parseRange(undefined, 100)).toBeNull();
    expect(parseRange('bytes=0-', 100)).toEqual({ start: 0, end: 99 });
    expect(parseRange('bytes=10-19', 100)).toEqual({ start: 10, end: 19 });
    expect(parseRange('bytes=-10', 100)).toEqual({ start: 90, end: 99 });
    expect(parseRange('bytes=50-500', 100)).toEqual({ start: 50, end: 99 });
  });
  it('rejects unsatisfiable ranges', () => {
    expect(parseRange('bytes=100-', 100)).toBe('invalid');
    expect(parseRange('bytes=20-10', 100)).toBe('invalid');
    expect(parseRange('items=0-1', 100)).toBe('invalid');
  });
});
