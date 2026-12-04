import { getStore } from '@netlify/blobs';
import { handle } from '../lib/picks-core.mjs';

export default async (req) => {
  let body = null;
  if (req.method === 'POST') { try { const t = await req.text(); if (t.length < 2000) body = JSON.parse(t); } catch (e) {} }
  const r = await handle(getStore('carousel-picks'), req.method, body);
  return new Response(JSON.stringify(r.body), { status: r.status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
};
export const config = { path: '/api/picks' };
