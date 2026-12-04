// Shared Like tally for the carousel options page. Pure logic, so it can be tested without Netlify.
// Data shape: { "<slide id>": ["SA", "KL"] }  (initials of everyone who liked that slide)
export const KEY = 'all';
export const cleanWho = (w) => String(w || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
export const validId = (id) => /^k[a-z0-9]{1,10}$/.test(String(id || ''));

export async function handle(store, method, body) {
  let data = (await store.get(KEY, { type: 'json' })) || {};
  if (method === 'GET') return { status: 200, body: data };
  if (method !== 'POST') return { status: 405, body: { error: 'method' } };
  const who = cleanWho(body && body.who), id = body && body.id, on = !!(body && body.on);
  if (who.length < 1 || !validId(id)) return { status: 400, body: { error: 'bad input' } };
  const list = new Set(data[id] || []);
  if (on) {
    const everyone = new Set(Object.values(data).flat());
    if (!everyone.has(who) && everyone.size >= 40) return { status: 429, body: { error: 'too many people' } };
    list.add(who);
  } else list.delete(who);
  if (list.size) data[id] = [...list].sort(); else delete data[id];
  if (Object.keys(data).length > 1500) return { status: 429, body: { error: 'too many slides' } };
  await store.setJSON(KEY, data);
  return { status: 200, body: data };
}
