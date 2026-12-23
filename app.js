// Sanskruti Classes: sends approved WhatsApp template messages to parents (Director only).
// Deployed in Supabase > Edge Functions with the name wa-send (Verify JWT OFF, the code checks the login itself).
// Secrets to set once in Edge Functions > Secrets (never share them): WHATSAPP_TOKEN, WHATSAPP_PHONE_ID. Optional: WHATSAPP_WABA_ID (to list template status).
// Nothing secret is written in this file.

const URL_ = Deno.env.get('SUPABASE_URL')!;
const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, content-type, apikey, x-client-info', 'Content-Type': 'application/json' };
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: CORS });
const GRAPH = 'https://graph.facebook.com/v25.0';

// Only these templates may be sent. vars = how many {{n}} the template has.
const TEMPLATES: Record<string, { vars: number }> = {
  fee_reminder_v2: { vars: 3 },   // 1 student name, 2 amount, 3 date
  absent_alert: { vars: 2 },      // 1 student name, 2 date
  result_msg: { vars: 5 },        // 1 name, 2 exam, 3 marks line, 4 percent, 5 rank
  send_summary: { vars: 4 },      // 1 what was sent, 2 sent count, 3 failed count, 4 names
  low_attendance: { vars: 4 },    // 1 student name, 2 month, 3 percent, 4 absent days
};

const rest = (path: string, key: string, jwt: string, init: RequestInit = {}) =>
  fetch(`${URL_}/rest/v1/${path}`, { ...init, headers: { apikey: key, Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json', ...(init.headers || {}) } });

// WhatsApp does not allow new lines, tabs or long runs of spaces inside a value.
const clean = (v: unknown, max = 400) => { const s = String(v ?? '').replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim().slice(0, max); return s || '-'; };

async function sendOne(to: string, template: string, vars: string[]) {
  const token = Deno.env.get('WHATSAPP_TOKEN'), phone = Deno.env.get('WHATSAPP_PHONE_ID');
  if (!token || !phone) throw new Error('WHATSAPP_TOKEN or WHATSAPP_PHONE_ID secret is missing');
  const r = await fetch(`${GRAPH}/${phone}/messages`, {
    method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', to: '91' + to, type: 'template',
      template: { name: template, language: { code: 'mr' }, components: [{ type: 'body', parameters: vars.map((t) => ({ type: 'text', text: t })) }] } }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((j.error && (j.error.error_user_msg || j.error.message)) ? `${j.error.message || ''}${j.error.error_user_msg ? ' - ' + j.error.error_user_msg : ''} (code ${j.error.code}${j.error.error_subcode ? '/' + j.error.error_subcode : ''}${j.error.error_data?.details ? ', ' + j.error.error_data.details : ''})` : 'WhatsApp refused the message (' + r.status + ')');
  return String(j.messages?.[0]?.id || '');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const jwt = (req.headers.get('Authorization') || '').replace('Bearer ', '');
    if (!jwt) return out({ error: 'Login required' }, 401);
    const who = await (await fetch(`${URL_}/auth/v1/user`, { headers: { apikey: ANON, Authorization: `Bearer ${jwt}` } })).json();
    if (!who.id) return out({ error: 'Login required' }, 401);
    const prof = await (await rest(`profiles?id=eq.${who.id}&select=role,active`, ANON, jwt)).json();
    if (!prof[0] || prof[0].role !== 'director' || !prof[0].active) return out({ error: 'Only the director can send WhatsApp messages' }, 403);
    const body = await req.json();

    if (body.action === 'templates') {
      const waba = Deno.env.get('WHATSAPP_WABA_ID'), token = Deno.env.get('WHATSAPP_TOKEN');
      if (!waba || !token) return out({ error: 'The secret WHATSAPP_WABA_ID is not set, so the template list cannot be shown. Sending still works.' }, 200);
      const r = await fetch(`${GRAPH}/${waba}/message_templates?fields=name,status,language&limit=50`, { headers: { Authorization: `Bearer ${token}` } });
      const j = await r.json(); if (!r.ok) return out({ error: j.error?.message || 'Could not read the template list' }, 400);
      const rows: { name: string; status: string; language?: string }[] = (j.data || []).map((t: { name: string; status: string; language: string }) => ({ name: t.name, status: t.status, language: t.language }));
      // Connection check: which phone numbers does this WhatsApp account have, and what does the saved phone ID point to?
      try {
        const pr = await fetch(`${GRAPH}/${waba}/phone_numbers?fields=id,display_phone_number,verified_name`, { headers: { Authorization: `Bearer ${token}` } });
        const pj = await pr.json();
        if (pr.ok) for (const p of pj.data || []) rows.push({ name: 'PHONE ' + p.display_phone_number + ' = ID ' + p.id, status: String(p.verified_name || '') });
        else rows.push({ name: 'PHONE LIST ERROR', status: String(pj.error?.message || '') });
        const pid = Deno.env.get('WHATSAPP_PHONE_ID') || '';
        const qr = await fetch(`${GRAPH}/${pid}?fields=display_phone_number`, { headers: { Authorization: `Bearer ${token}` } });
        const qj = await qr.json();
        rows.push({ name: 'SAVED PHONE ID ' + pid, status: qr.ok ? 'OK ' + qj.display_phone_number : 'ERROR ' + String(qj.error?.message || '') });
        // The app must be subscribed to the WhatsApp account, otherwise sending fails with code 10. Check, and subscribe if missing.
        const sr = await fetch(`${GRAPH}/${waba}/subscribed_apps`, { headers: { Authorization: `Bearer ${token}` } });
        const sj = await sr.json();
        if (!sr.ok) rows.push({ name: 'SUBSCRIBED APPS ERROR', status: String(sj.error?.message || '') });
        else {
          const names = (sj.data || []).map((a: { whatsapp_business_api_data?: { name?: string }; name?: string }) => a.whatsapp_business_api_data?.name || a.name || 'app');
          rows.push({ name: 'SUBSCRIBED APPS', status: names.join(', ') || 'none' });
          if (!names.some((n: string) => /sanskruti/i.test(n))) {
            const pr2 = await fetch(`${GRAPH}/${waba}/subscribed_apps`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
            const pj2 = await pr2.json();
            rows.push({ name: 'SUBSCRIBE OUR APP NOW', status: pr2.ok ? 'DONE ' + JSON.stringify(pj2) : 'ERROR ' + String(pj2.error?.message || '') });
          }
        }
        // What does the saved token really cover? (no secret value is shown)
        const dr = await fetch(`${GRAPH}/debug_token?input_token=${encodeURIComponent(token)}`, { headers: { Authorization: `Bearer ${token}` } });
        const dj = await dr.json();
        if (dr.ok && dj.data) {
          rows.push({ name: 'TOKEN APP / TYPE', status: String(dj.data.app_id) + ' ' + String(dj.data.application || '') + ' / ' + String(dj.data.type || '') });
          for (const g of dj.data.granular_scopes || []) rows.push({ name: 'TOKEN SCOPE ' + g.scope, status: g.target_ids ? 'only for ' + g.target_ids.join(', ') : 'all' });
        } else rows.push({ name: 'TOKEN CHECK ERROR', status: String(dj.error?.message || '') });
      } catch (_e) { /* ignore */ }
      return out({ templates: rows });
    }

    if (body.action === 'send') {
      const items = Array.isArray(body.messages) ? body.messages : [];
      if (!items.length) return out({ error: 'No messages to send' }, 400);
      if (items.length > 300) return out({ error: 'At most 300 messages at a time' }, 400);
      const results: { i: number; ok: boolean; skipped?: boolean; error?: string }[] = [];
      const logs: Record<string, unknown>[] = [];
      let next = 0;
      async function worker() {
        while (true) {
          const i = next++; if (i >= items.length) return;
          const m = items[i] || {};
          const t = TEMPLATES[String(m.template)];
          const to = String(m.to || '');
          try {
            if (!t) throw new Error('Unknown template');
            if (!/^[6-9][0-9]{9}$/.test(to)) throw new Error('Mobile number is not a valid 10 digit number');
            if (!Array.isArray(m.vars) || m.vars.length !== t.vars) throw new Error('Wrong number of values for the template');
            const ref = m.ref ? String(m.ref).slice(0, 200) : null;
            if (ref && !body.force) {
              const dup = await (await rest(`wa_messages?ref=eq.${encodeURIComponent(ref)}&status=eq.sent&select=id&limit=1`, SERVICE, SERVICE)).json();
              if (Array.isArray(dup) && dup.length) { results.push({ i, ok: true, skipped: true }); continue; }
            }
            const id = await sendOne(to, String(m.template), m.vars.map((v: unknown) => clean(v)));
            logs.push({ student_id: m.student_id || null, kind: String(m.kind || m.template).slice(0, 40), template: m.template, to_mobile: to, ref, status: 'sent', wa_id: id });
            results.push({ i, ok: true });
          } catch (e) {
            const msg = (e as Error).message;
            logs.push({ student_id: m.student_id || null, kind: String(m.kind || m.template || '').slice(0, 40), template: String(m.template || ''), to_mobile: to.slice(0, 15), ref: null, status: 'failed', error: msg.slice(0, 300) });
            results.push({ i, ok: false, error: msg });
          }
        }
      }
      await Promise.all([worker(), worker(), worker(), worker(), worker()]);
      if (logs.length) await rest('wa_messages', SERVICE, SERVICE, { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(logs) });
      results.sort((a, b) => a.i - b.i);
      return out({ sent: results.filter((r) => r.ok && !r.skipped).length, skipped: results.filter((r) => r.skipped).length, failed: results.filter((r) => !r.ok).length, results });
    }

    return out({ error: 'Unknown action' }, 400);
  } catch (e) {
    return out({ error: (e as Error).message || 'Server error' }, 500);
  }
});
