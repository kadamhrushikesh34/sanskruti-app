(function () {
  'use strict';
  const C = window.SK_CONFIG, SB = window.SB;
  // styles for the attendance screens (kept here so only app.js and sb.js change)
  const extraCss = document.createElement('style');
  extraCss.textContent = `.att-row{display:flex;align-items:center;gap:10px;padding:9px 2px;border-bottom:1px solid var(--line)}.att-row:last-child{border-bottom:0}
.att-roll{width:46px;font-weight:700;color:var(--navy)}.att-name{flex:1;min-width:0;overflow-wrap:anywhere}
.seg{display:flex;gap:6px}.seg button{width:44px;height:38px;border:1px solid var(--line);background:#fff;border-radius:8px;font:inherit;font-weight:700;color:var(--muted);cursor:pointer}
.seg .seg-p.on{background:var(--ok);border-color:var(--ok);color:#fff}.seg .seg-a.on{background:var(--bad);border-color:var(--bad);color:#fff}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:12px}.cal-c{text-align:center;padding:8px 0;border-radius:8px;font-size:14px}
.cal-c.head{color:var(--muted);font-size:12px;padding:2px 0}.cal-c.day{background:#f4f5f9}.cal-c.p{background:var(--ok);color:#fff}.cal-c.a{background:var(--bad);color:#fff}.cal-c.hol{background:#c9ccd8;color:#333}
.dot{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;vertical-align:-1px}.dot.p{background:var(--ok)}.dot.a{background:var(--bad)}.dot.hol{background:#c9ccd8}
`;
  document.head.append(extraCss);
  const STDS = ['5', '6', '7', '8', '9', '10', 'MSCIT'];
  const stdLabel = (s) => (s === 'MSCIT' ? 'MS-CIT' : 'Std ' + s);
  const MEDIUMS = ['Marathi medium', 'Semi-English medium', 'English medium'];
  const RULES = ['Students must maintain discipline within the coaching premises.', 'Regular attendance is mandatory; leave must be informed in advance.', 'Any damage to institute property will be chargeable.', 'Students must complete assignments and tests as per schedule.', 'Use of mobile phones is strictly prohibited during class hours.', 'The coaching institute reserves the right to expel any student for misconduct.', 'Late payment of fees may result in additional charges'];
  const DECL = "I hereby declare that the information provided above is true and correct to the best of my knowledge. I agree to abide by the rules and regulations of the coaching institute, I hereby grant permission for my child's photograph to be used in class promotional materials, including posters, banners, and social media.";
  const BATCH = (std) => (std === 'MSCIT' ? 'Morning 7:00 AM to 7:00 PM' : 'Evening 4:00 PM to 7:00 PM');

  // ---- tiny DOM helper (text is always set as text, never as HTML) ----
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v === false || v == null) continue;
      if (k === 'class') el.className = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (k === 'value') el.value = v; else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  }
  const root = document.getElementById('app');
  const digits = (el, n) => el.addEventListener('input', () => { el.value = el.value.replace(/\D/g, '').slice(0, n); });
  const errText = (e) => (e && e.message ? e.message : 'Something went wrong. Please try again.');
  function field(label, input) { return h('div', {}, h('label', {}, label), input); }
  // a "Show password" tick box that reveals or hides the password boxes it is given
  function showToggle(...inputs) {
    const box = h('input', { type: 'checkbox', style: 'width:auto;margin-right:8px' });
    box.addEventListener('change', () => inputs.forEach((i) => { i.type = box.checked ? 'text' : 'password'; }));
    return h('label', { class: 'check', style: 'margin-top:8px;display:flex;align-items:center;color:var(--ink)' }, box, 'Show password');
  }

  const state = { profile: null, teacher: null, tab: 'home', loginTab: 'student' };

  // ---- shell ----
  function shell(content, navItems) {
    root.replaceChildren(...[
      h('header', { class: 'top' }, h('img', { src: 'logo.png', alt: '' }), h('div', {}, h('b', {}, 'SANSKRUTI CLASSES'), h('small', {}, 'Somthane  |  Moto to Give Best Education'))),
      navItems ? h('nav', { class: 'bar' }, navItems.map(([id, label]) => h('button', { class: state.tab === id ? 'on' : '', onclick: () => { state.tab = id; render(); } }, label))) : null,
      h('main', {}, content)
    ].filter(Boolean));
  }

  // ---- login ----
  function loginScreen(note) {
    const msg = h('div', {});
    if (note) msg.append(h('div', { class: 'msg info' }, note));
    const std = h('select', { id: 'l_std' }, STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    const roll = h('input', { id: 'l_roll', placeholder: 'e.g. B01, G01, M01', autocapitalize: 'characters', autocomplete: 'off' });
    const mobile = h('input', { id: 'l_mobile', inputmode: 'numeric', placeholder: '10 digit mobile number', autocomplete: 'tel' });
    const pass = h('input', { id: 'l_pass', type: 'password', autocomplete: 'current-password' });
    digits(mobile, 10);
    const go = h('button', { class: 'btn', style: 'width:100%;margin-top:14px' }, 'Login');
    const isStudent = state.loginTab === 'student';
    go.addEventListener('click', async () => {
      msg.replaceChildren();
      if (!/^[0-9]{10}$/.test(mobile.value)) return msg.append(h('div', { class: 'msg err' }, 'Mobile number must be exactly 10 digits.'));
      if (!pass.value) return msg.append(h('div', { class: 'msg err' }, 'Please enter your password.'));
      if (isStudent && !roll.value.trim()) return msg.append(h('div', { class: 'msg err' }, 'Please enter your roll number.'));
      go.disabled = true; go.textContent = 'Please wait...';
      try {
        const email = isStudent ? await SB.rpc('resolve_login', { p_mobile: mobile.value, p_std: std.value, p_roll: roll.value.trim() }) : await SB.rpc('resolve_staff_login', { p_mobile: mobile.value });
        if (!email) throw new Error('No account found for these details. Please check them.');
        await SB.signIn(email, pass.value);
        await boot();
      } catch (e) {
        go.disabled = false; go.textContent = 'Login';
        msg.append(h('div', { class: 'msg err' }, /invalid login|credentials/i.test(errText(e)) ? 'Wrong password. If you forgot it, ask Sanskruti Classes to reset it.' : errText(e)));
      }
    });
    shell(h('div', { class: 'login' },
      h('div', { class: 'brand' }, h('img', { src: 'logo.png', alt: '' }), h('h1', {}, 'SANSKRUTI CLASSES'), h('p', {}, 'Moto to Give Best Education')),
      h('div', { class: 'card' },
        h('div', { class: 'tabs' }, h('button', { class: isStudent ? 'on' : '', onclick: () => { state.loginTab = 'student'; loginScreen(); } }, 'Student / Parent'), h('button', { class: isStudent ? '' : 'on', onclick: () => { state.loginTab = 'staff'; loginScreen(); } }, 'Teacher / Director')),
        isStudent ? [field('Class', std), field('Roll number', roll)] : null,
        field('Mobile number', mobile), field('Password', pass), showToggle(pass), msg, go,
        isStudent ? h('p', { style: 'font-size:12px;color:var(--muted);margin:12px 0 0' }, 'First time? Your password is your first name (small letters) followed by your date of birth as ddmmyyyy, for example rohan15052012. You will be asked to change it. Forgot it? Ask Sanskruti Classes to reset it.') : null)));
  }

  // ---- first login: set a new password ----
  function changePasswordScreen(forced) {
    const a = h('input', { id: 'np1', type: 'password', autocomplete: 'new-password' }), b = h('input', { id: 'np2', type: 'password', autocomplete: 'new-password' });
    const msg = h('div', {}), btn = h('button', { class: 'btn' }, 'Save new password');
    btn.addEventListener('click', async () => {
      msg.replaceChildren();
      if (a.value.length < 8) return msg.append(h('div', { class: 'msg err' }, 'The password needs at least 8 characters.'));
      if (a.value !== b.value) return msg.append(h('div', { class: 'msg err' }, 'The two passwords do not match.'));
      btn.disabled = true;
      try { await SB.changePassword(a.value); await SB.rpc('mark_password_changed'); if (state.profile) state.profile.must_change_password = false; msg.append(h('div', { class: 'msg ok' }, 'Password changed.')); if (forced) await boot(); }
      catch (e) { btn.disabled = false; msg.append(h('div', { class: 'msg err' }, errText(e))); }
    });
    return h('div', { class: 'card', style: 'max-width:430px;margin:0 auto' }, h('h2', {}, forced ? 'Set your own password' : 'Change password'),
      forced ? h('div', { class: 'msg info' }, 'For safety, please choose a new password before you continue.') : null,
      field('New password (8 or more characters)', a), field('Type it again', b), showToggle(a, b), msg, h('div', { style: 'margin-top:12px' }, btn));
  }

  // ---- admission form (Director) ----
  function admissionScreen() {
    const today = new Date().toISOString().slice(0, 10);
    const f = {
      full_name: h('input', { id: 'a_name', autocomplete: 'off' }), dob: h('input', { id: 'a_dob', type: 'date', max: today }),
      gender: h('select', { id: 'a_gender' }, h('option', { value: '' }, 'Select'), h('option', { value: 'M' }, 'Boy'), h('option', { value: 'F' }, 'Girl')),
      standard: h('select', { id: 'a_std' }, h('option', { value: '' }, 'Select'), STDS.map((s) => h('option', { value: s }, stdLabel(s)))),
      medium: h('select', { id: 'a_medium' }, h('option', { value: '' }, 'Select'), MEDIUMS.map((m) => h('option', { value: m }, m))),
      school: h('input', { id: 'a_school' }), prev_percentage: h('input', { id: 'a_prev', placeholder: 'e.g. 82% or A grade' }),
      subjects: h('input', { id: 'a_subjects', placeholder: 'e.g. Science, Maths, English' }),
      batch_timing: h('input', { id: 'a_batch', placeholder: 'Evening 4:00 PM to 7:00 PM' }),
      mobile: h('input', { id: 'a_mobile', inputmode: 'numeric', placeholder: '10 digits' }), email: h('input', { id: 'a_email', type: 'email' }),
      address: h('textarea', { id: 'a_address', rows: '2' }),
      parent_name: h('input', { id: 'a_pname' }), parent_relation: h('input', { id: 'a_prel', placeholder: 'Father, Mother, Guardian' }),
      parent_mobile: h('input', { id: 'a_pmobile', inputmode: 'numeric', placeholder: '10 digits' }), parent_alt_mobile: h('input', { id: 'a_palt', inputmode: 'numeric', placeholder: '10 digits (optional)' }),
      admission_date: h('input', { id: 'a_date', type: 'date', value: today }),
      aadhaar: C.AADHAAR_ENABLED ? h('input', { id: 'a_aadhaar', inputmode: 'numeric', placeholder: '12 digits (optional)' }) : null
    };
    ['mobile', 'parent_mobile', 'parent_alt_mobile'].forEach((k) => digits(f[k], 10)); if (f.aadhaar) digits(f.aadhaar, 12);
    f.standard.addEventListener('change', () => { f.batch_timing.value = f.standard.value ? BATCH(f.standard.value) : ''; });
    const consent = h('input', { id: 'a_consent', type: 'checkbox' }), msg = h('div', {}), out = h('div', {});
    const save = h('button', { class: 'btn gold', style: 'margin-top:6px' }, 'Save admission');
    save.addEventListener('click', async () => {
      msg.replaceChildren();
      const need = [['full_name', "student's name"], ['dob', 'date of birth'], ['gender', 'gender'], ['standard', 'class'], ['mobile', 'mobile number']].find(([k]) => !f[k].value.trim());
      if (need) return msg.append(h('div', { class: 'msg err' }, 'Please fill the ' + need[1] + '.'));
      if (!/^[0-9]{10}$/.test(f.mobile.value)) return msg.append(h('div', { class: 'msg err' }, 'The mobile number must be exactly 10 digits.'));
      for (const k of ['parent_mobile', 'parent_alt_mobile']) if (f[k].value && !/^[0-9]{10}$/.test(f[k].value)) return msg.append(h('div', { class: 'msg err' }, 'The parent mobile number must be exactly 10 digits.'));
      if (f.aadhaar && f.aadhaar.value && f.aadhaar.value.length !== 12) return msg.append(h('div', { class: 'msg err' }, 'Aadhaar must be 12 digits, or leave it empty.'));
      if (!consent.checked) return msg.append(h('div', { class: 'msg err' }, 'The parent / guardian must agree to the declaration.'));
      const s = { academic_year: C.ACADEMIC_YEAR, consent: true };
      for (const k in f) if (f[k] && f[k].value !== '' && f[k].value != null) s[k] = typeof f[k].value === 'string' ? f[k].value.trim() : f[k].value;
      save.disabled = true; save.textContent = 'Saving...';
      try {
        const r = await SB.action({ action: 'admit', student: s });
        out.replaceChildren(h('div', { class: 'card', style: 'border:2px solid var(--ok)' }, h('h3', {}, 'Admission saved'),
          h('p', { class: 'big' }, r.student.roll_no), h('p', {}, r.student.full_name + ', ' + stdLabel(r.student.standard)),
          h('div', { class: 'msg info' }, 'Login: Class + Roll number + mobile number. First password: first name (small letters) + date of birth as ddmmyyyy.')));
        msg.replaceChildren(); save.textContent = 'Save admission'; save.disabled = false; window.scrollTo(0, 0);
        for (const k in f) if (f[k] && !['admission_date'].includes(k)) f[k].value = ''; consent.checked = false;
      } catch (e) { save.disabled = false; save.textContent = 'Save admission'; msg.append(h('div', { class: 'msg err' }, errText(e))); }
    });
    return h('div', {}, h('h2', {}, 'New admission'), out,
      h('div', { class: 'card' }, h('h3', {}, 'Student'), h('div', { class: 'grid' },
        field("Student's full name", f.full_name), field('Date of birth', f.dob), field('Gender', f.gender), field('Class', f.standard), field('Medium', f.medium),
        field('School name', f.school), field('Previous class percentage / grade', f.prev_percentage), field('Subjects enrolling for', f.subjects), field('Preferred batch timing', f.batch_timing),
        field('Student contact number', f.mobile), field('Email (optional)', f.email), field('Admission date', f.admission_date)),
        field('Address', f.address), f.aadhaar ? field('Aadhaar number (optional)', f.aadhaar) : null),
      h('div', { class: 'card' }, h('h3', {}, 'Parent / guardian'), h('div', { class: 'grid' },
        field('Name', f.parent_name), field('Relationship', f.parent_relation), field('Contact number', f.parent_mobile), field('Alternate contact number', f.parent_alt_mobile))),
      h('div', { class: 'card rules' }, h('h3', { style: 'text-align:center' }, 'Rules and Regulations'), h('ol', {}, RULES.map((r) => h('li', {}, r)))),
      h('div', { class: 'card' }, h('h3', {}, 'Declaration'), h('p', {}, DECL), h('label', { class: 'check' }, consent, 'The parent / guardian agrees to the declaration above.'), msg, save));
  }

  // ---- students list (Director) ----
  function studentsScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading students...'));
    const q = h('input', { id: 's_q', placeholder: 'Search by name, roll number or mobile' });
    const std = h('select', { id: 's_std' }, h('option', { value: '' }, 'All classes'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    let rows = [], confirming = null, resetting = null, notice = null;
    function draw() {
      const t = q.value.trim().toLowerCase(), cs = std.value;
      const list = rows.filter((r) => (!cs || r.standard === cs) && (!t || [r.full_name, r.roll_no, (r.student_contacts || {}).mobile || ''].join(' ').toLowerCase().includes(t)));
      box.replaceChildren(...(notice ? [h('div', { class: 'msg ' + (notice.ok ? 'ok' : 'err') }, notice.text)] : []), h('p', { style: 'color:var(--muted);margin:6px 0' }, list.length + ' students'),
        h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Roll', 'Name', 'Class', 'Mobile', 'Status', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, list.map((r) => h('tr', {}, h('td', {}, r.roll_no), h('td', {}, r.full_name), h('td', {}, stdLabel(r.standard)), h('td', {}, (r.student_contacts || {}).mobile || ''),
            h('td', {}, h('span', { class: 'pill' + (r.status === 'active' ? '' : ' bad') }, r.status)),
            h('td', {}, r.status === 'active' ? (confirming === r.id
              ? h('span', { class: 'row' }, h('button', { class: 'btn red', onclick: async () => { try { await SB.rpc('cancel_admission', { p_student: r.id }); r.status = 'cancelled'; confirming = null; draw(); } catch (e) { alert(errText(e)); } } }, 'Yes, cancel'), h('button', { class: 'btn line', onclick: () => { confirming = null; draw(); } }, 'No'))
              : resetting === r.id
              ? h('span', { class: 'row' }, h('button', { class: 'btn gold', onclick: async () => { try { await SB.action({ action: 'reset_password', student_id: r.id }); resetting = null; notice = { ok: true, text: 'Password reset for ' + r.full_name + ' (' + r.roll_no + '). New password: first name in small letters + date of birth as ddmmyyyy. He or she must set a new password at the next login.' }; draw(); } catch (e) { resetting = null; notice = { ok: false, text: errText(e) }; draw(); } } }, 'Yes, reset'), h('button', { class: 'btn line', onclick: () => { resetting = null; draw(); } }, 'No'))
              : h('span', { class: 'row' }, h('button', { class: 'btn line', onclick: () => { resetting = r.id; confirming = null; notice = null; draw(); } }, 'Reset password'), h('button', { class: 'btn line', onclick: () => { confirming = r.id; resetting = null; notice = null; draw(); } }, 'Cancel admission'))) : null)))))));
    }
    q.addEventListener('input', draw); std.addEventListener('change', draw);
    SB.select('students?select=id,roll_no,full_name,standard,status,student_contacts(mobile)&order=standard.asc,roll_no.asc').then((d) => { rows = d || []; draw(); }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'Students'), h('div', { class: 'row', style: 'margin-bottom:8px' }, h('div', { style: 'flex:2;min-width:200px' }, q), h('div', { style: 'flex:1;min-width:140px' }, std)), box);
  }


  // ---- attendance ----
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const todayIso = () => iso(new Date());
  const fmtDay = (s) => { const [y, m, d] = s.split('-'); return d + '-' + m + '-' + y; };
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Director and teachers: mark Present / Absent for one class on one day
  function attendanceScreen() {
    const p = state.profile, isDir = p.role === 'director';
    const allowed = isDir || !state.teacher || !state.teacher.standards || !state.teacher.standards.length ? STDS : STDS.filter((s) => state.teacher.standards.includes(s));
    const std = h('select', { id: 'at_std' }, h('option', { value: '' }, 'Select class'), allowed.map((s) => h('option', { value: s }, stdLabel(s))));
    const day = h('input', { id: 'at_day', type: 'date', value: todayIso(), max: todayIso() });
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Select a class to mark attendance.'));
    let students = [], marks = {}, holiday = null, hadSaved = false, busy = false;

    function note(kind, text) { return h('div', { class: 'msg ' + kind, style: 'margin-top:10px' }, text); }
    function count() { let pr = 0, ab = 0; students.forEach((s) => (marks[s.id] === 'A' ? ab++ : pr++)); return [pr, ab]; }

    function draw(msgEl) {
      if (!std.value) return box.replaceChildren(h('div', { class: 'msg info' }, 'Select a class to mark attendance.'));
      const parts = [];
      if (holiday) {
        parts.push(h('div', { class: 'msg info' }, 'Holiday on ' + fmtDay(day.value) + (holiday.note ? ': ' + holiday.note : '') + '. Attendance is not taken on a holiday.'));
        if (isDir) parts.push(h('button', { class: 'btn line', onclick: removeHoliday }, 'Remove holiday'));
        return box.replaceChildren(...parts, ...(msgEl ? [msgEl] : []));
      }
      if (!students.length) return box.replaceChildren(h('div', { class: 'msg info' }, 'No students in ' + stdLabel(std.value) + ' yet.'));
      const [pr, ab] = count();
      parts.push(h('div', { class: 'row', style: 'justify-content:space-between;align-items:center;margin:6px 0' },
        h('div', {}, h('b', {}, students.length + ' students'), '  ', h('span', { class: 'pill' }, 'Present ' + pr), ' ', h('span', { class: 'pill bad' }, 'Absent ' + ab)),
        h('button', { class: 'btn line', onclick: () => { students.forEach((s) => { marks[s.id] = 'P'; }); draw(); } }, 'All present')));
      if (!hadSaved) parts.push(h('div', { class: 'msg info', style: 'margin:6px 0' }, 'Not saved yet for this day. Everyone starts as Present. Tap Absent for those who did not come, then Save.'));
      parts.push(h('div', { class: 'card', style: 'padding:4px 10px' }, students.map((s) => h('div', { class: 'att-row' },
        h('span', { class: 'att-roll' }, s.roll_no), h('span', { class: 'att-name' }, s.full_name),
        h('span', { class: 'seg' },
          h('button', { class: 'seg-p' + (marks[s.id] !== 'A' ? ' on' : ''), onclick: () => { marks[s.id] = 'P'; draw(); } }, 'P'),
          h('button', { class: 'seg-a' + (marks[s.id] === 'A' ? ' on' : ''), onclick: () => { marks[s.id] = 'A'; draw(); } }, 'A'))))));
      parts.push(h('button', { class: 'btn gold', id: 'at_save', disabled: busy, onclick: save }, 'Save attendance'));
      if (isDir) parts.push(h('div', { style: 'margin-top:14px' }, h('button', { class: 'btn line', onclick: askHoliday }, 'Mark this day as a holiday')));
      box.replaceChildren(...parts, ...(msgEl ? [msgEl] : []));
    }

    async function load() {
      if (!std.value) return draw();
      if (!day.value) return box.replaceChildren(note('err', 'Please choose a date.'));
      if (day.value > todayIso()) return box.replaceChildren(note('err', 'You cannot mark attendance for a future date.'));
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const [st, at, ho] = await Promise.all([
          SB.select('students?select=id,roll_no,full_name&status=eq.active&standard=eq.' + encodeURIComponent(std.value) + '&order=roll_no.asc'),
          SB.select('attendance?select=student_id,status&day=eq.' + day.value),
          SB.select('holidays?select=day,note&day=eq.' + day.value)]);
        students = st || []; marks = {}; hadSaved = false; holiday = (ho && ho[0]) || null;
        const ids = new Set(students.map((s) => s.id));
        (at || []).forEach((r) => { if (ids.has(r.student_id)) { marks[r.student_id] = r.status; hadSaved = true; } });
        students.forEach((s) => { if (!marks[s.id]) marks[s.id] = 'P'; });
        draw();
      } catch (e) { box.replaceChildren(note('err', errText(e))); }
    }
    async function save() {
      busy = true; draw();
      try {
        await SB.upsert('attendance', students.map((s) => ({ student_id: s.id, day: day.value, status: marks[s.id] === 'A' ? 'A' : 'P', marked_by: SB.userId })), 'student_id,day');
        hadSaved = true; busy = false; const [pr, ab] = count();
        draw(note('ok', 'Saved for ' + fmtDay(day.value) + ': ' + pr + ' present, ' + ab + ' absent.'));
      } catch (e) { busy = false; draw(note('err', errText(e))); }
    }
    function askHoliday() {
      const why = h('input', { id: 'at_why', placeholder: 'Reason (optional), e.g. Diwali' });
      box.append(h('div', { class: 'card', style: 'margin-top:12px' }, h('h3', {}, 'Mark ' + fmtDay(day.value) + ' as a holiday'),
        h('p', { style: 'color:var(--muted);margin:0 0 8px' }, 'Attendance already saved for this day, for all classes, will be deleted.'), why,
        h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn red', onclick: async () => {
          try { await SB.remove('attendance?day=eq.' + day.value); await SB.upsert('holidays', [{ day: day.value, note: why.value.trim() || null }], 'day'); load(); } catch (e) { alert(errText(e)); } } }, 'Yes, mark holiday'),
          h('button', { class: 'btn line', onclick: () => draw() }, 'Cancel'))));
    }
    async function removeHoliday() { try { await SB.remove('holidays?day=eq.' + day.value); load(); } catch (e) { alert(errText(e)); } }

    std.addEventListener('change', load); day.addEventListener('change', load);
    return h('div', {}, h('h2', {}, 'Attendance'), h('div', { class: 'row', style: 'margin-bottom:8px' }, h('div', { style: 'flex:1;min-width:150px' }, std), h('div', { style: 'flex:1;min-width:150px' }, day)), box);
  }

  // Student: own attendance, month by month
  function myAttendanceScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    let att = {}, hol = {}, view = new Date(); view.setDate(1);
    function draw() {
      const y = view.getFullYear(), m = view.getMonth(), first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
      let P = 0, A = 0, allP = 0, allA = 0;
      Object.keys(att).forEach((d) => { if (att[d] === 'P') allP++; else allA++; });
      for (let d = 1; d <= days; d++) { const k = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'); if (att[k] === 'P') P++; else if (att[k] === 'A') A++; }
      const cells = []; for (let i = 0; i < first.getDay(); i++) cells.push(h('div', { class: 'cal-c' }));
      for (let d = 1; d <= days; d++) {
        const k = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
        const cls = hol[k] != null ? 'hol' : att[k] === 'P' ? 'p' : att[k] === 'A' ? 'a' : '';
        cells.push(h('div', { class: 'cal-c day ' + cls, title: hol[k] ? hol[k] : '' }, String(d)));
      }
      const pct = (a, b) => (a + b ? Math.round((a * 100) / (a + b)) + '%' : '-');
      box.replaceChildren(
        h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between;align-items:center' },
          h('button', { class: 'btn line', 'aria-label': 'Previous month', onclick: () => { view = new Date(y, m - 1, 1); draw(); } }, '<'),
          h('b', {}, MONTHS[m] + ' ' + y),
          h('button', { class: 'btn line', 'aria-label': 'Next month', onclick: () => { view = new Date(y, m + 1, 1); draw(); } }, '>')),
          h('div', { class: 'cal' }, ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x) => h('div', { class: 'cal-c head' }, x)), cells),
          h('div', { class: 'row', style: 'margin-top:10px;gap:14px' }, h('span', {}, h('i', { class: 'dot p' }), 'Present'), h('span', {}, h('i', { class: 'dot a' }), 'Absent'), h('span', {}, h('i', { class: 'dot hol' }), 'Holiday'))),
        h('div', { class: 'card' }, h('h3', {}, MONTHS[m] + ': ' + pct(P, A)), h('p', { style: 'margin:0' }, 'Present ' + P + ' days, absent ' + A + ' days'),
          h('p', { style: 'margin:8px 0 0;color:var(--muted)' }, 'Overall: ' + pct(allP, allA) + ' (' + allP + ' present, ' + allA + ' absent)')));
    }
    Promise.all([SB.select('attendance?select=day,status&order=day.desc&limit=1000'), SB.select('holidays?select=day,note')]).then(([a, hs]) => {
      att = {}; (a || []).forEach((r) => { att[r.day] = r.status; }); hol = {}; (hs || []).forEach((r) => { hol[r.day] = r.note || ''; }); draw();
    }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'My attendance'), box);
  }

  // ---- home and profile ----
  function homeScreen() {
    const p = state.profile, name = p.full_name;
    return h('div', {}, h('div', { class: 'card' }, h('h2', { style: 'margin:0 0 4px' }, 'Welcome, ' + name), h('p', { style: 'margin:0;color:var(--muted)' }, p.role === 'director' ? 'Director' : p.role === 'teacher' ? 'Teacher' : 'Student')),
      h('div', { class: 'card' }, h('h3', {}, 'Batch timings'), h('p', { style: 'margin:0' }, 'Std 5 to 10: Evening 4:00 PM to 7:00 PM'), h('p', { style: 'margin:4px 0 0' }, 'MS-CIT: Morning 7:00 AM to 7:00 PM')),
      h('div', { class: 'msg info' }, 'More sections (results, fees, study material) are being added.'));
  }
  function profileScreen() {
    const p = state.profile;
    return h('div', {}, h('div', { class: 'card' }, h('h2', { style: 'margin-top:0' }, 'Profile'), h('p', {}, p.full_name), h('p', { style: 'color:var(--muted)' }, p.role),
      h('button', { class: 'btn line', onclick: () => { SB.signOut(); state.profile = null; state.tab = 'home'; loginScreen(); } }, 'Log out')), changePasswordScreen(false));
  }

  function render() {
    const p = state.profile; if (!p) return loginScreen();
    if (p.must_change_password) return shell(changePasswordScreen(true), null);
    const canAtt = p.role === 'director' || (p.role === 'teacher' && state.teacher && (state.teacher.perms || []).includes('attendance') && (state.teacher.perms || []).includes('view_students'));
    const nav = p.role === 'director' ? [['home', 'Home'], ['admission', 'Admission'], ['students', 'Students'], ['attendance', 'Attendance'], ['profile', 'Profile']]
      : p.role === 'teacher' ? [['home', 'Home'], canAtt ? ['attendance', 'Attendance'] : null, ['profile', 'Profile']].filter(Boolean)
      : [['home', 'Home'], ['attendance', 'Attendance'], ['profile', 'Profile']];
    const screens = { home: homeScreen, admission: admissionScreen, students: studentsScreen, attendance: p.role === 'student' ? myAttendanceScreen : attendanceScreen, profile: profileScreen };
    shell((screens[state.tab] || homeScreen)(), nav);
  }

  async function boot() {
    if (!SB.signedIn) return loginScreen();
    try {
      const me = await SB.select('profiles?select=full_name,role,active,must_change_password');
      const p = me && me[0];
      if (!p) { SB.signOut(); return loginScreen('Your account was not found. Please contact Sanskruti Classes.'); }
      if (!p.active) { SB.signOut(); return loginScreen('This login is no longer active. Please contact Sanskruti Classes.'); }
      state.profile = p; state.tab = 'home';
      if (p.role === 'teacher') { try { const t = await SB.select('teachers?select=perms,standards'); state.teacher = (t && t[0]) || null; } catch (e) { state.teacher = null; } }
      render();
    } catch (e) { SB.signOut(); loginScreen('Please login again.'); }
  }
  boot();
})();
