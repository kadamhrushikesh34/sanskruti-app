// A tiny Supabase client (login, database calls, server actions). No outside libraries.
(function () {
  const C = window.SK_CONFIG, KEY = 'sk_session';
  let session = null;
  try { session = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { session = null; }
  const save = (s) => { session = s; try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch (e) {} };
  const hdr = (token, extra) => Object.assign({ apikey: C.PUBLISHABLE_KEY, 'Content-Type': 'application/json' }, token ? { Authorization: 'Bearer ' + token } : {}, extra || {});
  const fail = async (r) => { let j = {}; try { j = await r.json(); } catch (e) {} const err = new Error(j.message || j.msg || j.error_description || j.error || ('Error ' + r.status)); err.status = r.status; err.code = j.code; return err; };
  const fromToken = (j) => ({ access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Math.floor(Date.now() / 1000) + (j.expires_in || 3600) - 30, user_id: j.user && j.user.id });

  async function token() {
    if (!session) return null;
    if (session.expires_at > Math.floor(Date.now() / 1000)) return session.access_token;
    const r = await fetch(C.SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: hdr(), body: JSON.stringify({ refresh_token: session.refresh_token }) });
    if (!r.ok) { save(null); return null; }
    save(fromToken(await r.json())); return session.access_token;
  }
  async function call(path, opt) {
    opt = opt || {};
    const t = await token();
    const r = await fetch(C.SUPABASE_URL + path, { method: opt.method || 'GET', headers: hdr(t, opt.headers), body: opt.body ? JSON.stringify(opt.body) : undefined });
    if (!r.ok) throw await fail(r);
    if (r.status === 204) return null;
    const txt = await r.text(); return txt ? JSON.parse(txt) : null;
  }
  window.SB = {
    get signedIn() { return !!session; },
    async signIn(email, password) {
      const r = await fetch(C.SUPABASE_URL + '/auth/v1/token?grant_type=password', { method: 'POST', headers: hdr(), body: JSON.stringify({ email, password }) });
      if (!r.ok) throw await fail(r);
      save(fromToken(await r.json()));
    },
    get userId() { return session && session.user_id; },
    signOut() { save(null); },
    changePassword: (password) => call('/auth/v1/user', { method: 'PUT', body: { password } }),
    select: (path) => call('/rest/v1/' + path),
    insert: (table, row) => call('/rest/v1/' + table, { method: 'POST', body: row, headers: { Prefer: 'return=representation' } }),
    upsert: (table, rows, conflict) => call('/rest/v1/' + table + '?on_conflict=' + conflict, { method: 'POST', body: rows, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' } }),
    remove: (path) => call('/rest/v1/' + path, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }),
    update: (path, row) => call('/rest/v1/' + path, { method: 'PATCH', body: row, headers: { Prefer: 'return=representation' } }),
    rpc: (name, args) => call('/rest/v1/rpc/' + name, { method: 'POST', body: args || {} }),
    async upload(bucket, path, file) {
      const t = await token();
      const r = await fetch(C.SUPABASE_URL + '/storage/v1/object/' + bucket + '/' + path.split('/').map(encodeURIComponent).join('/'), { method: 'POST', headers: { apikey: C.PUBLISHABLE_KEY, Authorization: 'Bearer ' + t, 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'false' }, body: file });
      if (!r.ok) throw await fail(r);
    },
    async fileBlob(bucket, path) {
      const t = await token();
      const r = await fetch(C.SUPABASE_URL + '/storage/v1/object/authenticated/' + bucket + '/' + path.split('/').map(encodeURIComponent).join('/'), { headers: { apikey: C.PUBLISHABLE_KEY, Authorization: 'Bearer ' + t } });
      if (!r.ok) throw await fail(r);
      return r.blob();
    },
    removeFiles: (bucket, paths) => call('/storage/v1/object/' + bucket, { method: 'DELETE', body: { prefixes: paths } }),
    action: (body) => call('/functions/v1/' + C.ADMIN_FUNCTION, { method: 'POST', body }),
    wa: (body) => call('/functions/v1/' + (C.WA_FUNCTION || 'wa-send'), { method: 'POST', body })
  };
})();
