/**
 * Sprint 2 optional YouTube discovery endpoint.
 * Configure YOUTUBE_API_KEY and YOUTUBE_CHANNEL_ID on Vercel.
 * Public GET is deliberately rate-limited through short shared cache only.
 * This is a demonstrator; production must add authentication + persistent storage.
 */
let cached = null;
let cachedAt = 0;
const ttlMs = 30 * 60 * 1000;

async function google(path, params, key) {
  const query = new URLSearchParams({ ...params, key });
  const r = await fetch(`https://www.googleapis.com/youtube/v3/${path}?${query}`);
  const data = await r.json();
  if (!r.ok) throw new Error(data?.error?.message || 'YouTube API returned an error');
  return data;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=60');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const key = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;
  if (!key || !channelId) return res.status(503).json({ error: 'Konfigurasi YOUTUBE_API_KEY dan YOUTUBE_CHANNEL_ID belum tersedia di Vercel.' });
  if (!/^UC[\w-]{22}$/.test(channelId)) return res.status(500).json({ error: 'YOUTUBE_CHANNEL_ID tidak valid.' });
  if (cached && Date.now() - cachedAt < ttlMs) return res.status(200).json(cached);
  try {
    const channel = await google('channels', { part: 'contentDetails', id: channelId }, key);
    const uploadsId = channel.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
    if (!uploadsId) return res.status(404).json({ error: 'Channel atau playlist uploads tidak ditemukan.' });
    const playlist = await google('playlistItems', { part: 'snippet,contentDetails', playlistId: uploadsId, maxResults: '20' }, key);
    const ids = (playlist.items || []).map(x => x.contentDetails?.videoId).filter(Boolean);
    if (!ids.length) return res.status(200).json({ videos: [] });
    const videos = await google('videos', { part: 'snippet', id: ids.join(',') }, key);
    const result = { videos: (videos.items || []).map(v => ({ id: v.id, title: v.snippet?.title || 'Tanpa Judul', publishedAt: v.snippet?.publishedAt || null, description: v.snippet?.description || '', source: 'YouTube API' })) };
    cached = result;
    cachedAt = Date.now();
    return res.status(200).json(result);
  } catch (err) {
    return res.status(502).json({ error: 'Tidak dapat mengambil video: ' + String(err.message).slice(0,180) });
  }
};
