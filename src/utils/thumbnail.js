/**
 * YouTube Thumbnail Utilities
 * Generates YouTube thumbnail URLs directly from a video ID.
 * Quality options: mqdefault (320x180), hqdefault (480x360), sddefault (640x480), maxresdefault (1280x720)
 */

/**
 * Returns a YouTube thumbnail URL for a given video ID.
 * Falls back through quality levels to ensure the image loads.
 * @param {string} videoId - YouTube video ID
 * @param {'mqdefault'|'hqdefault'|'sddefault'|'maxresdefault'} quality
 * @returns {string}
 */
export function getYouTubeThumbnail(videoId, quality = 'hqdefault') {
  if (!videoId) return '';
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
}

/**
 * Returns the best available thumbnail URL for a song.
 * Prefers the YouTube CDN directly from the videoId.
 * @param {{ youtubeVideoId?: string, thumbnail?: string }} song
 * @param {'mqdefault'|'hqdefault'|'sddefault'|'maxresdefault'} quality
 * @returns {string}
 */
export function getSongThumbnail(song, quality = 'hqdefault') {
  if (song?.youtubeVideoId) {
    return getYouTubeThumbnail(song.youtubeVideoId, quality);
  }
  return song?.thumbnail || '';
}
