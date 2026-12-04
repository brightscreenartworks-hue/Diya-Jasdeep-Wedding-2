// POST /api/rsvp — Bride side (Version 2) site.
// Passes each RSVP to the main site's /api/rsvp, which saves it to the shared
// RSVP database shown in the admin panel. No database key is needed here.
const { readBody } = require('./_lib');
const TARGET = 'https://diyajasdeepwedding.vercel.app/api/rsvp';

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.statusCode = 405; res.setHeader('Allow', 'POST'); return res.end(JSON.stringify({ error: 'Use POST.' })); }
  const body = await readBody(req);
  try {
    const r = await fetch(TARGET, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': String(req.headers['user-agent'] || '').slice(0, 200) },
      body: JSON.stringify(body)
    });
    res.statusCode = r.status;
    return res.end(await r.text());
  } catch (e) {
    console.error(e);
    res.statusCode = 502;
    return res.end(JSON.stringify({ error: 'Could not save the RSVP.' }));
  }
};
