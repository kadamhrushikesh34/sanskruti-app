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

.pick{display:block;width:100%;text-align:left;background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin-top:6px;font:inherit;cursor:pointer}
.rc-wrap{display:flex;justify-content:center;overflow-x:auto}
.rcpt{width:794px;min-height:1000px;background:#fff;color:#14231a;font-family:Georgia,'Times New Roman',serif;border:1px solid #cfe5d6;position:relative;padding-bottom:70px;flex:none;box-sizing:border-box}
.rc-top{background:#166534;color:#fff;font-style:italic;text-align:right;padding:10px 28px;font-size:14px;letter-spacing:.5px}
.rc-head{text-align:center;padding:16px 24px 6px}.rc-head img{width:84px;height:84px;object-fit:contain}
.rc-name{font-weight:700;font-size:30px;letter-spacing:1.5px;color:#166534;margin-top:4px}.rc-name2{font-weight:700;font-size:17px;letter-spacing:6px;color:#166534}
.rc-small{font-family:Arial,sans-serif;font-size:12px;color:#556;margin-top:3px}
.rc-pill{margin:14px auto;width:fit-content;background:#166534;color:#fff;font-family:Arial,sans-serif;font-weight:700;letter-spacing:2px;padding:8px 34px;border-radius:999px;font-size:15px}
.rc-box{margin:10px 40px;border:1px solid #86c79a;background:#ecfdf3;border-radius:8px;padding:12px 16px;font-family:Arial,sans-serif;font-size:14px}
.rc-box div{display:flex;padding:4px 0}.rc-box span{width:130px;color:#166534}.rc-box b{font-weight:600}
.rc-tbl{margin:14px 40px;width:calc(100% - 80px);border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px}
.rc-tbl th{background:#166534;color:#fff;padding:9px 10px;text-align:left}.rc-tbl td{padding:9px 10px;border-bottom:1px solid #cfe5d6}.rc-tbl tr.bal td{background:#dcfce7;font-weight:700}
.rc-pay{display:flex;gap:20px;margin:14px 40px;font-family:Arial,sans-serif;font-size:14px;align-items:stretch}.rc-pay>div{flex:1}.rc-pay p{margin:6px 0}
.rc-chip{display:inline-block;background:#dcfce7;border:1px solid #86c79a;color:#166534;padding:3px 12px;border-radius:999px;font-size:12px;font-weight:700}.rc-mode{font-weight:700}
.rc-tot{background:#ecfdf3;border:1px solid #86c79a;border-radius:8px;text-align:center;padding:14px 10px}.rc-amt{font-size:26px;font-weight:700;color:#166534;margin:6px 0}.rc-tot small{color:#445}
.rc-sig{display:flex;justify-content:space-between;align-items:flex-end;margin:26px 50px 0}
.rc-stampbox{text-align:center}.rc-stampbox img{width:120px;height:auto;opacity:.95}.rc-paid{font-family:Arial,sans-serif;font-weight:700;color:#166534;letter-spacing:2px;margin-top:4px;font-size:13px}
.rc-signbox{text-align:center;font-family:Arial,sans-serif;font-size:13px;min-width:190px}.rc-signbox img{width:150px;height:auto}.rc-line{border-top:1px solid #333;margin:2px 0 4px}
.af-doc{display:flex;flex-direction:column;gap:14px;flex:none}
.af{width:794px;height:1120px;box-sizing:border-box;padding:20px;background:#fff;color:#111;font-family:Georgia,'Times New Roman',serif;flex:none;border:1px solid #ccc}
.af-frame{border:5px solid #1a1a1a;height:100%;box-sizing:border-box;position:relative;overflow:hidden}
.af-head{display:flex;align-items:center;gap:18px;padding:18px 26px 6px}.af-head img{width:100px;height:auto}
.af-title{flex:1;text-align:center}.af-title b{display:block;font-size:44px;letter-spacing:1px;line-height:1.05}.af-title span{font-size:20px}
.af-rule{height:9px;background:#b9b9b9;margin:8px 26px;border-radius:2px}
.af-addr{white-space:pre;display:flex;align-items:center;justify-content:center;gap:10px;font-family:Arial,sans-serif;font-weight:700;font-size:19px;padding-bottom:10px}
.af-pin{width:26px;height:26px;border-radius:50%;background:#111;position:relative;flex:none}.af-pin:after{content:"";position:absolute;left:9px;top:8px;width:8px;height:8px;border-radius:50%;background:#fff}
.af-bar{white-space:pre;background:#111;color:#fff;font-family:Arial,sans-serif;font-weight:700;font-size:19px;padding:7px 14px;text-align:center}
.af-pill{display:inline-block;border:2px solid #111;border-radius:12px;padding:3px 22px;font-family:Arial,sans-serif;font-weight:700;font-size:21px}
.af-date{font-family:Arial,sans-serif;font-weight:700;font-size:15px;margin-left:34px}
.af-sec{text-align:center;font-weight:700;font-size:21px;margin:18px 0 10px;letter-spacing:.3px}
.af-row{display:flex;align-items:flex-end;gap:8px;margin:0 36px 15px;font-size:18px}
.af-row:before{content:"";width:4px;height:17px;background:#111;flex:none;margin-bottom:3px}
.af-row .l{white-space:nowrap}.af-row .v{flex:1;border-bottom:1.5px dotted #333;min-height:22px;font-family:Arial,sans-serif;font-size:16px;font-weight:700;padding:0 4px 1px;min-width:0;overflow-wrap:anywhere}
.af-rules{border:3px solid #111;margin:22px 46px;padding:12px 28px 14px}.af-rules h4{text-align:center;font-size:28px;margin:0 0 12px}.af-rules p{margin:0 0 11px;font-size:15px;line-height:1.25}
.af-div{height:9px;background:#111;margin-top:30px}
.af-decl{padding:12px 54px}.af-decl b{font-family:Arial,sans-serif;font-size:15px}.af-decl p{font-size:17px;line-height:2.25;text-align:justify;margin:12px 0}
.af-decl .nm{display:inline-block;min-width:330px;border-bottom:1.5px dotted #333;font-family:Arial,sans-serif;font-weight:700;font-size:16px;text-align:center}
.af-sig{font-size:22px;margin:38px 0 0}.af-thanks{position:absolute;right:34px;bottom:26px;font-family:'Brush Script MT','Segoe Script','Lucida Handwriting',cursive;font-size:44px;font-weight:700;line-height:.95;transform:rotate(-8deg);text-align:center}
.rc-foot{position:absolute;left:0;right:0;bottom:0;background:#166534;color:#fff;text-align:center;padding:12px;font-style:italic;font-size:15px}
#printArea{display:none}
@media print{
  body>*:not(#printArea){display:none!important}
  :root{padding:0!important}
  body{background:#fff!important;padding:0!important}
  #printArea{display:block}
  #printArea .af-doc{zoom:1!important;display:block}
  #printArea .af{width:210mm;height:296mm;border:0;margin:0;overflow:hidden;break-after:page;page-break-after:always}
  #printArea .af:last-child{break-after:auto;page-break-after:auto}
  #printArea .rcpt{zoom:1!important;border:0;width:210mm;height:296mm;min-height:0;margin:0;overflow:hidden}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  #printArea .tbl th{position:static}
}

.top-badge{background:var(--gold);color:#231a05;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:700;margin-left:6px;white-space:nowrap}

.crumbs{margin:0 0 10px;color:var(--muted)}.crumbs a{color:var(--navy);font-weight:600}
.folder{font-size:16px}
.picker{max-height:260px;overflow:auto;border:1px solid var(--line);border-radius:10px;background:#fff;padding:4px}.pk-row{display:flex;gap:10px;align-items:center;padding:6px;margin:0;color:var(--ink);border-bottom:1px solid var(--line)}.pk-row:last-child{border-bottom:0}.pk-row input{width:auto}
body.viewing{overflow:hidden}
.viewer{position:fixed;inset:0;z-index:50;background:#3b3f4a;display:flex;flex-direction:column;-webkit-user-select:none;user-select:none}
.viewer-top{display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--navy);color:#fff}.viewer-top b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:45%}
.viewer-body{flex:1;overflow:auto;padding:8px;-webkit-overflow-scrolling:touch}
.viewer .pg{margin:0 auto 10px;background:#fff;box-shadow:0 1px 6px rgba(0,0,0,.4)}.viewer .pg canvas{display:block}
.viewer-msg{color:#fff;text-align:center;padding:40px 16px}.viewer-img{display:block;max-width:100%;margin:0 auto}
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
      navItems ? h('nav', { class: 'bar' }, navItems.map(([id, label, on]) => h('button', { class: (on === undefined ? state.tab === id : on) ? 'on' : '', onclick: () => { state.tab = id; render(); } }, label))) : null,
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
      const snap = { date: f.admission_date.value ? fmtDay(f.admission_date.value) : '', name: f.full_name.value.trim(), dob: fmtDay(f.dob.value), gender: f.gender.value === 'F' ? 'Female' : 'Male', address: f.address.value.trim(), mobile: f.mobile.value, email: f.email.value.trim(),
        school: f.school.value.trim(), prev: f.prev_percentage.value.trim(), pname: f.parent_name.value.trim(), pmobile: f.parent_mobile.value, prel: f.parent_relation.value.trim(), palt: f.parent_alt_mobile.value,
        std: stdLabel(f.standard.value), medium: f.standard.value === 'MSCIT' ? '' : f.medium.value, subjects: f.standard.value === 'MSCIT' ? 'MS-CIT' : f.subjects.value.trim(), batch: f.batch_timing.value.trim() };
      save.disabled = true; save.textContent = 'Saving...';
      try {
        const r = await SB.action({ action: 'admit', student: s });
        out.replaceChildren(h('div', { class: 'card', style: 'border:2px solid var(--ok)' }, h('h3', {}, 'Admission saved'),
          h('p', { class: 'big' }, r.student.roll_no), h('p', {}, r.student.full_name + ', ' + stdLabel(r.student.standard)),
          h('div', { class: 'msg info' }, 'Login: Class + Roll number + mobile number. First password: first name (small letters) + date of birth as ddmmyyyy.'),
          h('button', { class: 'btn', style: 'margin-top:8px', onclick: () => openAdmissionForm(Object.assign({}, snap, { roll: r.student.roll_no })) }, 'Download admission form (PDF)')));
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

  // ---- admission form PDF (same layout as the paper form, without the photo box) ----
  function admissionFormNode(d) {
    const row = (l, v) => h('div', { class: 'af-row' }, h('span', { class: 'l' }, l + ' :'), h('span', { class: 'v' }, v || ''));
    const head = () => [
      h('div', { class: 'af-head' }, h('img', { src: 'logo.png', alt: '' }), h('div', { class: 'af-title' }, h('b', {}, 'SANSKRUTI CLASSES'), h('span', {}, 'Moto to Give Best Education...'))),
      h('div', { class: 'af-rule' }),
      h('div', { class: 'af-addr' }, h('span', { class: 'af-pin' }), 'At.Post Somthane,  Tal. Sinnar, Dist. Nashik - 422103'),
      h('div', { class: 'af-bar' }, 'Contact : Mr. Rushi Kadam Sir   9623215466 / 9579401530')];
    const p1 = h('div', { class: 'af' }, h('div', { class: 'af-frame' }, ...head(),
      h('div', { style: 'text-align:center;margin-top:12px' }, h('span', { class: 'af-pill' }, 'ADMISSION FORM'), h('span', { class: 'af-date' }, 'Date : ' + (d.date || ''))),
      h('div', { class: 'af-sec' }, 'STUDENT INFORMATION'),
      row('Full Name', d.name), row('Date of Birth', d.dob), row('Gender', d.gender), row('Address', d.address), row('Contact Number', d.mobile), row('Email ID', d.email), row('School Name', d.school), row('Previous Class Percentage/Grades', d.prev),
      h('div', { class: 'af-sec' }, 'PARENT / GUARDIAN INFORMATION'),
      row('Name', d.pname), row('Contact Number', d.pmobile), row('Relationship with Student', d.prel), row('Alternate Contact Number', d.palt)));
    const p2 = h('div', { class: 'af' }, h('div', { class: 'af-frame' },
      h('div', { class: 'af-sec', style: 'margin-top:30px' }, 'COURSE DETAILS'),
      row('Standard', d.std), row('Medium', d.medium), row('Subjects Enrolling For', d.subjects), row('Preferred Batch Timing', d.batch), row('Roll Number', d.roll),
      h('div', { class: 'af-rules' }, h('h4', {}, 'Rules and Regulations'), RULES.map((r, i) => h('p', {}, (i + 1) + '. ' + r))),
      h('div', { class: 'af-div' }),
      h('div', { class: 'af-decl' }, h('b', {}, 'Declaration:'),
        h('p', {}, 'I ', h('span', { class: 'nm' }, d.pname || ''), ' hereby declare that the information provided above is true and correct to the best of my knowledge. I agree to abide by the rules and regulations of the coaching institute, I hereby grant permission for my child\'s photograph to be used in class promotional materials, including posters, banners, and social media.'),
        h('div', { class: 'af-sig' }, 'Signature of Student : ………………………………'),
        h('div', { class: 'af-sig' }, 'Signature of Parent/Guardian: …………………………..')),
      h('div', { class: 'af-thanks' }, 'Thank', h('br'), 'you!')));
    return h('div', { class: 'af-doc' }, p1, p2);
  }
  function admissionFormData(s, k) {
    k = k || {};
    return { date: s.admission_date ? fmtDay(s.admission_date) : '', name: s.full_name, dob: s.dob ? fmtDay(s.dob) : '', gender: s.gender === 'F' ? 'Female' : s.gender === 'M' ? 'Male' : '', address: k.address,
      mobile: k.mobile, email: k.email, school: s.school, prev: s.prev_percentage, pname: k.parent_name, pmobile: k.parent_mobile, prel: k.parent_relation, palt: k.parent_alt_mobile,
      std: stdLabel(s.standard), medium: s.standard === 'MSCIT' ? '' : s.medium, subjects: s.standard === 'MSCIT' ? 'MS-CIT' : s.subjects, batch: s.batch_timing, roll: s.roll_no };
  }
  function openAdmissionForm(d) {
    const main = document.querySelector('main'); if (!main) return;
    const node = admissionFormNode(d), wrap = h('div', { class: 'rc-wrap' }, node);
    const fit = () => { const w = Math.min(window.innerWidth, 1100) - 24; node.style.zoom = String(Math.min(1, w / 794)); };
    main.replaceChildren(h('div', { class: 'row', style: 'margin-bottom:10px' },
      h('button', { class: 'btn line', onclick: () => { window.removeEventListener('resize', fit); render(); } }, 'Back'),
      h('button', { class: 'btn', onclick: () => printNode(node, false) }, 'Download / Print admission form')),
      h('p', { style: 'color:var(--muted);margin:0 0 8px' }, 'In the print window, choose "Save as PDF" as the printer to download it. The form has 2 pages and no photo.'), wrap);
    fit(); window.addEventListener('resize', fit); window.scrollTo(0, 0);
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
        h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Roll', 'Name', 'Class', 'Mobile', 'Status', 'Form', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, list.map((r) => h('tr', {}, h('td', {}, r.roll_no), h('td', {}, r.full_name), h('td', {}, stdLabel(r.standard)), h('td', {}, (r.student_contacts || {}).mobile || ''),
            h('td', {}, h('span', { class: 'pill' + (r.status === 'active' ? '' : ' bad') }, r.status)),
            h('td', {}, h('button', { class: 'btn line', onclick: async () => { try { const x = await SB.select('students?select=*,student_contacts(*)&id=eq.' + r.id); const st = x && x[0]; if (!st) throw new Error('Student not found.'); openAdmissionForm(admissionFormData(st, st.student_contacts)); } catch (e) { notice = { ok: false, text: errText(e) }; draw(); } } }, 'Form')),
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


  // ---- fees and receipts ----
  const VIA = ['PhonePe', 'Google Pay', 'Paytm', 'Net banking', 'Other'];
  const money = (n) => Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const rs = (n) => 'Rs. ' + money(n);
  const W1 = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const W2 = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const w99 = (n) => (n < 20 ? W1[n] : W2[Math.floor(n / 10)] + (n % 10 ? ' ' + W1[n % 10] : ''));
  function words(n) {
    n = Math.floor(Number(n) || 0); if (!n) return 'Zero'; const o = [];
    for (const [v, l] of [[10000000, 'Crore'], [100000, 'Lakh'], [1000, 'Thousand'], [100, 'Hundred']]) { if (n >= v) { const q = Math.floor(n / v); o.push((q >= 100 ? words(q) : w99(q)) + ' ' + l); n %= v; } }
    if (n) o.push(w99(n)); return o.join(' ');
  }

  // Download a table as a file that opens in Excel (CSV with a byte-order mark so Marathi and other text stays correct)
  function downloadCsv(name, header, rows) {
    const q = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const text = '﻿' + [header, ...rows].map((r) => r.map(q).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    const a = h('a', { href: url, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  // Print a piece of the page (the browser's print window also saves it as PDF)
  function printNode(node, landscape) {
    let area = document.getElementById('printArea'); if (area) area.remove();
    area = h('div', { id: 'printArea' }); area.append(node.cloneNode(true)); document.body.append(area);
    let st = document.getElementById('printPage'); if (st) st.remove();
    st = h('style', { id: 'printPage' }); st.textContent = '@page{size:A4 ' + (landscape ? 'landscape' : 'portrait') + ';margin:' + (landscape ? '10mm' : '0') + '}'; document.head.append(st);
    const clean = () => { const x = document.getElementById('printArea'); if (x) x.remove(); window.removeEventListener('afterprint', clean); };
    window.addEventListener('afterprint', clean); window.print();
  }

  // The receipt page (A4, green and white)
  function receiptNode(info) {
    const { s, p, total, upto } = info, bal = Math.max(total - upto, 0), clear = total > 0 && total - upto <= 0, title = clear ? 'FEE CLEARANCE RECEIPT' : 'FEE RECEIPT';
    const mode = p.mode + (p.online_via ? ' (' + p.online_via + ')' : '');
    const kv = [['Receipt No.', p.receipt_no], ['Date', fmtDay(p.paid_on)], ['Student Name', s.full_name], ['Class / Roll', stdLabel(s.standard) + ' / ' + s.roll_no]];
    const lines = [['Tuition Fee (this payment)', p.amount], ['Total Fee', total], ['Paid So Far', upto], ['Balance', bal]];
    return h('div', { class: 'rcpt' },
      h('div', { class: 'rc-top' }, 'Learn | Practice | Excel'),
      h('div', { class: 'rc-head' }, h('img', { src: 'logo.png', alt: '' }), h('div', { class: 'rc-name' }, 'SANSKRUTI CLASSES'), h('div', { class: 'rc-name2' }, 'SOMTHANE'),
        h('div', { class: 'rc-small' }, 'At Post Somthane, Tal. Sinnar, Dist. Nashik - 422103'), h('div', { class: 'rc-small' }, 'Director Rushi Kadam: 9623215466 / 9579401530')),
      h('div', { class: 'rc-pill' }, title),
      h('div', { class: 'rc-box' }, kv.map(([a, b]) => h('div', {}, h('span', {}, a), h('b', {}, ': ' + b)))),
      h('table', { class: 'rc-tbl' }, h('thead', {}, h('tr', {}, h('th', { style: 'width:14%' }, 'Sr. No.'), h('th', {}, 'Particulars'), h('th', { style: 'width:26%;text-align:right' }, 'Amount (Rs.)'))),
        h('tbody', {}, lines.map(([a, b], i) => h('tr', { class: i === 3 ? 'bal' : '' }, h('td', { style: 'text-align:center' }, String(i + 1)), h('td', {}, a), h('td', { style: 'text-align:right' }, money(b)))))),
      h('div', { class: 'rc-pay' },
        h('div', {}, h('span', { class: 'rc-chip' }, 'Payment Mode'), h('p', { class: 'rc-mode' }, mode), h('p', {}, 'Amount Paid   : ' + rs(p.amount)), h('p', {}, 'Payment Date : ' + fmtDay(p.paid_on)), p.note ? h('p', {}, 'Note : ' + p.note) : null),
        h('div', { class: 'rc-tot' }, h('b', {}, 'Total Paid'), h('div', { class: 'rc-amt' }, rs(p.amount)), h('small', {}, '(' + words(p.amount) + ' Only)'))),
      h('div', { class: 'rc-sig' },
        h('div', { class: 'rc-stampbox' }, h('img', { src: 'stamp.png', alt: '' }), h('div', { class: 'rc-paid' }, clear ? 'PAID IN FULL' : 'PAID')),
        h('div', { class: 'rc-signbox' }, h('img', { src: 'sign.png', alt: '' }), h('div', { class: 'rc-line' }), h('b', {}, 'Director'), h('div', {}, 'Rushi Kadam'))),
      h('div', { class: 'rc-foot' }, 'Your Success... Our Mission...'));
  }
  // Show one receipt in place of the page; staff can also send it to the parent on WhatsApp
  async function openReceipt(info, staff) {
    const main = document.querySelector('main'); if (!main) return;
    const node = receiptNode(info), wrap = h('div', { class: 'rc-wrap' }, node);
    const fit = () => { const w = Math.min(window.innerWidth, 1100) - 24; node.style.zoom = String(Math.min(1, w / 794)); };
    let wa = null;
    if (staff) {
      try {
        const c = await SB.select('student_contacts?select=mobile,parent_mobile,parent_name&student_id=eq.' + info.s.id);
        const k = c && c[0]; if (k) {
          const bal = Math.max(info.total - info.upto, 0);
          const text = 'नमस्कार ' + (k.parent_name || 'पालक') + ', ' + info.s.full_name + ' (' + stdLabel(info.s.standard) + ') ची फी ' + rs(info.p.amount) + ' मिळाली. पावती क्र. ' + info.p.receipt_no + ', दिनांक ' + fmtDay(info.p.paid_on) + '. एकूण फी: ' + rs(info.total) + ', भरलेली: ' + rs(info.upto) + ', बाकी: ' + rs(bal) + '. धन्यवाद. - संस्कृती क्लासेस, सोमठाणे';
          wa = 'https://wa.me/91' + (k.parent_mobile || k.mobile) + '?text=' + encodeURIComponent(text);
        }
      } catch (e) { wa = null; }
    }
    main.replaceChildren(h('div', { class: 'row', style: 'margin-bottom:10px' },
      h('button', { class: 'btn line', onclick: () => { window.removeEventListener('resize', fit); render(); } }, 'Back'),
      h('button', { class: 'btn', onclick: () => printNode(node, false) }, 'Download / Print receipt'),
      wa ? h('a', { class: 'btn gold', href: wa, target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'Send to parent on WhatsApp') : null),
      h('p', { style: 'color:var(--muted);margin:0 0 8px' }, 'In the print window, choose "Save as PDF" as the printer to download it.'), wrap);
    fit(); window.addEventListener('resize', fit); window.scrollTo(0, 0);
  }
  function receiptInfo(s, pays, p, total) {
    const upto = pays.filter((x) => x.created_at <= p.created_at).reduce((a, x) => a + Number(x.amount), 0);
    return { s, p, total: Number(total || 0), upto };
  }

  // Director: collect fees, pending report, payments report
  function feesScreen() {
    const tabs = [['collect', 'Collect fee'], ['pending', 'Pending fees'], ['paid', 'Payments']];
    const body = h('div', {});
    const bar = h('div', { class: 'row', style: 'margin-bottom:10px' });
    const show = (t) => { state.feeTab = t; bar.replaceChildren(...tabs.map(([id, l]) => h('button', { class: 'btn ' + (t === id ? '' : 'line'), onclick: () => show(id) }, l))); body.replaceChildren(({ collect: collectFee, pending: pendingFees, paid: paymentsReport }[t])()); };
    setTimeout(() => show(state.feeTab || 'collect'), 0);
    return h('div', {}, h('h2', {}, 'Fees'), bar, body);
  }

  function collectFee() {
    const q = h('input', { id: 'f_q', placeholder: 'Search student by name, roll number or mobile' });
    const list = h('div', {}), detail = h('div', {});
    let all = [];
    function drawList() {
      const t = q.value.trim().toLowerCase();
      if (!t) return list.replaceChildren();
      const hit = all.filter((r) => [r.full_name, r.roll_no, r.mobile || ''].join(' ').toLowerCase().includes(t)).slice(0, 8);
      list.replaceChildren(...(hit.length ? hit.map((r) => h('button', { class: 'pick', onclick: () => { q.value = ''; list.replaceChildren(); open(r); } }, h('b', {}, r.roll_no), '  ', r.full_name, '  ', h('span', { style: 'color:var(--muted)' }, stdLabel(r.standard) + (r.mobile ? '  |  ' + r.mobile : '')))) : [h('div', { class: 'msg info' }, 'No student found.')]));
    }
    async function open(r) {
      detail.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const [fs, pays] = await Promise.all([SB.select('fee_totals?select=total_fee&student_id=eq.' + r.student_id), SB.select('payments?select=*&student_id=eq.' + r.student_id + '&order=created_at.asc')]);
        draw(r, fs && fs[0] ? Number(fs[0].total_fee) : 0, pays || []);
      } catch (e) { detail.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function draw(r, total, pays) {
      const paid = pays.reduce((a, x) => a + Number(x.amount), 0), pend = Math.max(total - paid, 0), msg = h('div', {});
      const tot = h('input', { id: 'f_total', inputmode: 'decimal', value: total || '', placeholder: 'Total fee in Rs.' });
      tot.addEventListener('input', () => { tot.value = tot.value.replace(/[^0-9.]/g, ''); });
      const saveTot = h('button', { class: 'btn line', onclick: async () => {
        const v = Number(tot.value); msg.replaceChildren();
        if (!(v >= 0) || tot.value === '') return msg.append(h('div', { class: 'msg err' }, 'Please enter the total fee.'));
        try { await SB.upsert('fee_totals', [{ student_id: r.student_id, total_fee: v, updated_at: new Date().toISOString() }], 'student_id'); draw(r, v, pays); } catch (e) { msg.append(h('div', { class: 'msg err' }, errText(e))); }
      } }, 'Save total fee');
      const amt = h('input', { id: 'f_amt', inputmode: 'decimal', placeholder: 'Amount in Rs.' });
      amt.addEventListener('input', () => { amt.value = amt.value.replace(/[^0-9.]/g, ''); });
      const dt = h('input', { id: 'f_date', type: 'date', value: todayIso(), max: todayIso() });
      const mode = h('select', { id: 'f_mode' }, h('option', { value: 'Cash' }, 'Cash'), h('option', { value: 'Online' }, 'Online'));
      const via = h('select', { id: 'f_via' }, h('option', { value: '' }, 'Select app or bank'), VIA.map((v) => h('option', { value: v }, v)));
      const viaBox = h('div', { hidden: true }, field('Paid through', via));
      mode.addEventListener('change', () => { viaBox.hidden = mode.value !== 'Online'; });
      const note = h('input', { id: 'f_note', placeholder: 'Optional note' });
      const rec = h('button', { class: 'btn gold', id: 'f_save', onclick: async () => {
        msg.replaceChildren(); const a = Number(amt.value);
        if (!(total > 0)) return msg.append(h('div', { class: 'msg err' }, 'Please save the total fee first.'));
        if (!(a > 0)) return msg.append(h('div', { class: 'msg err' }, 'Please enter the amount.'));
        if (a > pend) return msg.append(h('div', { class: 'msg err' }, 'The amount is more than the pending fee (' + rs(pend) + ').'));
        if (!dt.value || dt.value > todayIso()) return msg.append(h('div', { class: 'msg err' }, 'Please choose a valid date, not in the future.'));
        if (mode.value === 'Online' && !via.value) return msg.append(h('div', { class: 'msg err' }, 'Please select how it was paid (PhonePe, Google Pay, Paytm, Net banking or Other).'));
        rec.disabled = true;
        try {
          const row = await SB.rpc('record_payment', { p_student: r.student_id, p_amount: a, p_paid_on: dt.value, p_mode: mode.value, p_via: mode.value === 'Online' ? via.value : null, p_note: note.value.trim() || null });
          const p = Array.isArray(row) ? row[0] : row; const np = pays.concat([p]);
          r.paid = Number(r.paid || 0) + a; r.pending = Math.max(total - r.paid, 0);
          draw(r, total, np); detail.prepend(h('div', { class: 'msg ok' }, 'Payment saved. Receipt ' + p.receipt_no + '.'));
          openReceipt(receiptInfo({ id: r.student_id, full_name: r.full_name, standard: r.standard, roll_no: r.roll_no }, np, p, total), true);
        } catch (e) { rec.disabled = false; msg.append(h('div', { class: 'msg err' }, errText(e))); }
      } }, 'Save payment and make receipt');
      detail.replaceChildren(
        h('div', { class: 'card' }, h('h3', {}, r.roll_no + '  ' + r.full_name), h('p', { style: 'margin:0;color:var(--muted)' }, stdLabel(r.standard)),
          h('div', { class: 'row', style: 'margin:10px 0;gap:18px' }, h('div', {}, h('small', {}, 'Total fee'), h('div', {}, h('b', {}, rs(total)))), h('div', {}, h('small', {}, 'Paid'), h('div', {}, h('b', {}, rs(paid)))), h('div', {}, h('small', {}, 'Pending'), h('div', {}, h('b', { style: 'color:' + (pend > 0 ? 'var(--bad)' : 'var(--ok)') }, rs(pend))))),
          field('Total fee for this student (Rs.)', tot), h('div', { style: 'margin-top:8px' }, saveTot)),
        h('div', { class: 'card' }, h('h3', {}, 'New payment'), h('div', { class: 'grid' }, field('Amount (Rs.)', amt), field('Date', dt), field('Mode', mode), viaBox, field('Note', note)), msg, h('div', { style: 'margin-top:10px' }, rec)),
        h('div', { class: 'card' }, h('h3', {}, 'Payments so far'), pays.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Receipt', 'Date', 'Amount', 'Mode', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, pays.map((p) => h('tr', {}, h('td', {}, p.receipt_no), h('td', {}, fmtDay(p.paid_on)), h('td', {}, money(p.amount)), h('td', {}, p.mode + (p.online_via ? ' (' + p.online_via + ')' : '')),
            h('td', {}, h('button', { class: 'btn line', onclick: () => openReceipt(receiptInfo({ id: r.student_id, full_name: r.full_name, standard: r.standard, roll_no: r.roll_no }, pays, p, total), true) }, 'Receipt'))))))) : h('p', { style: 'margin:0;color:var(--muted)' }, 'No payment yet.')));
    }
    q.addEventListener('input', drawList);
    Promise.all([SB.select('fee_summary?select=*&status=eq.active&order=standard.asc,roll_no.asc'), SB.select('student_contacts?select=student_id,mobile')]).then(([fs, cs]) => {
      const m = {}; (cs || []).forEach((c) => { m[c.student_id] = c.mobile; }); all = (fs || []).map((r) => Object.assign({ mobile: m[r.student_id] }, r));
    }, (e) => detail.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, q, list, h('div', { style: 'margin-top:10px' }, detail));
  }

  function pendingFees() {
    const std = h('select', { id: 'p_std' }, h('option', { value: '' }, 'All classes'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    let rows = [], contacts = {};
    const sel = () => rows.filter((r) => !std.value || r.standard === std.value);
    function draw() {
      const list = sel(), pend = list.filter((r) => Number(r.pending) > 0).sort((a, b) => Number(b.pending) - Number(a.pending));
      const sum = (a, k) => a.reduce((x, r) => x + Number(r[k] || 0), 0);
      const by = STDS.map((s) => { const g = rows.filter((r) => r.standard === s); return { s, n: g.length, np: g.filter((r) => Number(r.pending) > 0).length, t: sum(g, 'total_fee'), p: sum(g, 'paid'), d: sum(g, 'pending') }; }).filter((g) => g.n);
      const report = h('div', { id: 'pend_report' },
        h('h3', {}, 'Pending fees' + (std.value ? ': ' + stdLabel(std.value) : ': all classes')),
        h('p', { style: 'margin:0 0 8px' }, pend.length + ' students have pending fee. Total pending ', h('b', {}, rs(sum(pend, 'pending'))), '.'),
        h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Class', 'Roll', 'Name', 'Total', 'Paid', 'Pending', 'Parent mobile'].map((x) => h('th', {}, x)))),
          h('tbody', {}, pend.map((r) => h('tr', {}, h('td', {}, stdLabel(r.standard)), h('td', {}, r.roll_no), h('td', {}, r.full_name), h('td', {}, money(r.total_fee)), h('td', {}, money(r.paid)), h('td', {}, h('b', {}, money(r.pending))), h('td', {}, (contacts[r.student_id] || {}).parent_mobile || (contacts[r.student_id] || {}).mobile || ''))))), pend.length ? null : h('p', {}, 'No pending fee.')));
      const reminder = (r) => { const c = contacts[r.student_id] || {}; const n = c.parent_mobile || c.mobile; if (!n) return null; const t = 'नमस्कार ' + (c.parent_name || 'पालक') + ', ' + r.full_name + ' (' + stdLabel(r.standard) + ') ची फी ' + rs(r.pending) + ' बाकी आहे. कृपया फी जमा करावी. - संस्कृती क्लासेस, सोमठाणे'; return h('a', { class: 'btn line', href: 'https://wa.me/91' + n + '?text=' + encodeURIComponent(t), target: '_blank', rel: 'noopener', style: 'text-decoration:none;padding:6px 10px' }, 'Remind'); };
      box.replaceChildren(
        h('div', { class: 'card' }, h('h3', {}, 'Whole institute'), h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Class', 'Students', 'With pending', 'Total fee', 'Collected', 'Pending'].map((x) => h('th', {}, x)))),
          h('tbody', {}, by.map((g) => h('tr', {}, h('td', {}, stdLabel(g.s)), h('td', {}, String(g.n)), h('td', {}, String(g.np)), h('td', {}, money(g.t)), h('td', {}, money(g.p)), h('td', {}, h('b', {}, money(g.d))))),
            h('tr', {}, h('td', {}, h('b', {}, 'All')), h('td', {}, h('b', {}, String(rows.length))), h('td', {}, h('b', {}, String(rows.filter((r) => Number(r.pending) > 0).length))), h('td', {}, h('b', {}, money(sum(rows, 'total_fee')))), h('td', {}, h('b', {}, money(sum(rows, 'paid')))), h('td', {}, h('b', {}, money(sum(rows, 'pending')))))))),
        ),
        h('div', { class: 'card' }, report,
          h('div', { class: 'row', style: 'margin-top:10px' },
            h('button', { class: 'btn', onclick: () => downloadCsv('pending-fees' + (std.value ? '-std-' + std.value : '') + '.csv', ['Class', 'Roll', 'Name', 'Total fee', 'Paid', 'Pending', 'Parent mobile'], pend.map((r) => [stdLabel(r.standard), r.roll_no, r.full_name, r.total_fee, r.paid, r.pending, (contacts[r.student_id] || {}).parent_mobile || (contacts[r.student_id] || {}).mobile || ''])) }, 'Download Excel (CSV)'),
            h('button', { class: 'btn line', onclick: () => printNode(report, true) }, 'Print or save as PDF')),
          pend.length ? h('div', { style: 'margin-top:12px' }, h('h3', {}, 'Remind parents on WhatsApp'), h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('tbody', {}, pend.map((r) => h('tr', {}, h('td', {}, r.roll_no + '  ' + r.full_name), h('td', {}, money(r.pending)), h('td', {}, reminder(r))))))), h('p', { style: 'color:var(--muted);margin:6px 0 0' }, 'Each button opens WhatsApp with a ready Marathi message. You press Send yourself.')) : null));
    }
    std.addEventListener('change', draw);
    Promise.all([SB.select('fee_summary?select=*&status=eq.active&order=standard.asc,roll_no.asc'), SB.select('student_contacts?select=student_id,mobile,parent_mobile,parent_name')]).then(([fs, cs]) => { rows = fs || []; (cs || []).forEach((c) => { contacts[c.student_id] = c; }); draw(); }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('div', { style: 'max-width:260px;margin-bottom:10px' }, std), box);
  }

  function paymentsReport() {
    const std = h('select', { id: 'r_std' }, h('option', { value: '' }, 'All classes'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    const d = new Date(), first = iso(new Date(d.getFullYear(), d.getMonth(), 1));
    const from = h('input', { id: 'r_from', type: 'date', value: first }), to = h('input', { id: 'r_to', type: 'date', value: todayIso() });
    const box = h('div', {});
    async function load() {
      if (!from.value || !to.value || from.value > to.value) return box.replaceChildren(h('div', { class: 'msg err' }, 'Please choose a valid date range.'));
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        let rows = await SB.select('payments?select=receipt_no,amount,paid_on,mode,online_via,note,students(full_name,roll_no,standard)&paid_on=gte.' + from.value + '&paid_on=lte.' + to.value + '&order=paid_on.asc,created_at.asc');
        rows = (rows || []).filter((r) => r.students && (!std.value || r.students.standard === std.value));
        const total = rows.reduce((a, r) => a + Number(r.amount), 0), cash = rows.filter((r) => r.mode === 'Cash').reduce((a, r) => a + Number(r.amount), 0);
        const report = h('div', { id: 'pay_report' }, h('h3', {}, 'Payments ' + fmtDay(from.value) + ' to ' + fmtDay(to.value) + (std.value ? ', ' + stdLabel(std.value) : '')),
          h('p', { style: 'margin:0 0 8px' }, rows.length + ' payments. Total ', h('b', {}, rs(total)), '. Cash ' + rs(cash) + ', online ' + rs(total - cash) + '.'),
          h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Date', 'Receipt', 'Roll', 'Name', 'Class', 'Amount', 'Mode'].map((x) => h('th', {}, x)))),
            h('tbody', {}, rows.map((r) => h('tr', {}, h('td', {}, fmtDay(r.paid_on)), h('td', {}, r.receipt_no), h('td', {}, r.students.roll_no), h('td', {}, r.students.full_name), h('td', {}, stdLabel(r.students.standard)), h('td', {}, money(r.amount)), h('td', {}, r.mode + (r.online_via ? ' (' + r.online_via + ')' : ''))))))));
        box.replaceChildren(h('div', { class: 'card' }, report, h('div', { class: 'row', style: 'margin-top:10px' },
          h('button', { class: 'btn', onclick: () => downloadCsv('payments-' + from.value + '-to-' + to.value + '.csv', ['Date', 'Receipt', 'Roll', 'Name', 'Class', 'Amount', 'Mode', 'Paid through', 'Note'], rows.map((r) => [fmtDay(r.paid_on), r.receipt_no, r.students.roll_no, r.students.full_name, stdLabel(r.students.standard), r.amount, r.mode, r.online_via || '', r.note || ''])) }, 'Download Excel (CSV)'),
          h('button', { class: 'btn line', onclick: () => printNode(report, true) }, 'Print or save as PDF'))));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    [std, from, to].forEach((x) => x.addEventListener('change', load)); setTimeout(load, 0);
    return h('div', {}, h('div', { class: 'grid' }, field('From', from), field('To', to), field('Class', std)), box);
  }

  // Student: own fee and receipts
  function myFeesScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    Promise.all([SB.select('students?select=id,full_name,standard,roll_no'), SB.select('fee_totals?select=total_fee'), SB.select('payments?select=*&order=created_at.asc')]).then(([ss, fs, ps]) => {
      const s = ss && ss[0], total = fs && fs[0] ? Number(fs[0].total_fee) : 0, pays = ps || [];
      if (!s) return box.replaceChildren(h('div', { class: 'msg info' }, 'No fee details yet.'));
      const paid = pays.reduce((a, x) => a + Number(x.amount), 0), pend = Math.max(total - paid, 0);
      const detail = h('div', { hidden: true });
      box.replaceChildren(
        h('div', { class: 'card' }, h('h3', {}, 'Fee summary'), h('div', { class: 'row', style: 'gap:18px' }, h('div', {}, h('small', {}, 'Total fee'), h('div', {}, h('b', {}, rs(total)))), h('div', {}, h('small', {}, 'Paid'), h('div', {}, h('b', {}, rs(paid))))),
          h('button', { class: 'btn line', style: 'margin-top:12px', onclick: () => { detail.hidden = !detail.hidden; } }, 'Fee details')),
        h('div', { class: 'card' }, h('h3', {}, 'Receipts'), pays.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Receipt', 'Date', 'Amount', 'Mode', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, pays.map((p) => h('tr', {}, h('td', {}, p.receipt_no), h('td', {}, fmtDay(p.paid_on)), h('td', {}, money(p.amount)), h('td', {}, p.mode + (p.online_via ? ' (' + p.online_via + ')' : '')),
            h('td', {}, h('button', { class: 'btn line', onclick: () => openReceipt(receiptInfo(s, pays, p, total), false) }, 'Download'))))))) : h('p', { style: 'margin:0;color:var(--muted)' }, 'No payment yet.')));
      detail.append(h('div', { class: 'card' }, h('p', { style: 'margin:0' }, 'Pending fee: ', h('b', { style: 'color:' + (pend > 0 ? 'var(--bad)' : 'var(--ok)') }, rs(pend)))));
      box.children[0].append(detail);
    }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'My fees'), box);
  }


  // ---- results and ranks ----
  const EXAM_TYPES = ['Chapter test', 'Unit test', 'Semester exam', 'Prelim'];
  const nz = (n) => String(Math.round(Number(n) * 100) / 100);
  const normRoll = (x) => String(x == null ? '' : x).replace(/\s+/g, '').toUpperCase();

  // Reading a marks file: CSV, or an Excel .xlsx (an .xlsx is a zip of XML files, read here without any library)
  function parseCsv(text) {
    text = text.replace(/^﻿/, '');
    const first = text.split(/\r?\n/, 1)[0] || '';
    const d = [',', ';', '\t'].map((c) => [c, first.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === d) { row.push(cur); cur = ''; }
      else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else if (c !== '\r') cur += c;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows.map((r) => r.map((x) => x.trim())).filter((r) => r.some((x) => x !== ''));
  }
  async function inflateRaw(bytes) {
    const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  async function unzip(buf) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf);
    let e = u8.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('This file is not a valid Excel (.xlsx) file.');
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const files = {};
    for (let i = 0; i < n; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
      files[new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl))] = { method: dv.getUint16(p + 10, true), csize: dv.getUint32(p + 20, true), off: dv.getUint32(p + 42, true) };
      p += 46 + nl + xl + cl;
    }
    return { async get(name) {
      const f = files[name]; if (!f) return null;
      const start = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true), data = u8.subarray(start, start + f.csize);
      return new TextDecoder().decode(f.method === 0 ? data : await inflateRaw(data));
    } };
  }
  const colIdx = (ref) => { let n = 0; for (const ch of String(ref).replace(/[0-9]/g, '')) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
  async function readXlsx(buf) {
    const z = await unzip(buf), dp = new DOMParser(), ss = [];
    const sx = await z.get('xl/sharedStrings.xml');
    if (sx) dp.parseFromString(sx, 'application/xml').querySelectorAll('si').forEach((si) => ss.push(Array.from(si.querySelectorAll('t')).map((t) => t.textContent).join('')));
    let path = 'xl/worksheets/sheet1.xml';
    const wb = await z.get('xl/workbook.xml'), rel = await z.get('xl/_rels/workbook.xml.rels');
    if (wb && rel) {
      const sh = dp.parseFromString(wb, 'application/xml').querySelector('sheet');
      const rid = sh && (sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id'));
      if (rid) dp.parseFromString(rel, 'application/xml').querySelectorAll('Relationship').forEach((r) => { if (r.getAttribute('Id') === rid) { const t = r.getAttribute('Target'); path = t.startsWith('/') ? t.slice(1) : 'xl/' + t; } });
    }
    const sheet = await z.get(path); if (!sheet) throw new Error('Could not read the first sheet of this Excel file.');
    const rows = [];
    dp.parseFromString(sheet, 'application/xml').querySelectorAll('sheetData > row').forEach((rw) => {
      const row = [];
      rw.querySelectorAll(':scope > c').forEach((c) => {
        const t = c.getAttribute('t'), v = c.querySelector('v'); let val = '';
        if (t === 's') val = v ? (ss[Number(v.textContent)] || '') : '';
        else if (t === 'inlineStr') val = Array.from(c.querySelectorAll('t')).map((x) => x.textContent).join('');
        else val = v ? v.textContent : '';
        row[colIdx(c.getAttribute('r') || 'A1')] = String(val).trim();
      });
      for (let k = 0; k < row.length; k++) if (row[k] == null) row[k] = '';
      rows.push(row);
    });
    return rows.filter((r) => r.some((x) => x !== ''));
  }
  async function readTable(file) {
    const name = file.name.toLowerCase();
    if (/\.(csv|txt)$/.test(name)) return parseCsv(await file.text());
    if (/\.xlsx$/.test(name)) return readXlsx(await file.arrayBuffer());
    if (/\.xls$/.test(name)) throw new Error('This is an old .xls file. In Excel choose Save As, then ".xlsx" or "CSV", and upload that.');
    throw new Error('Please upload an Excel (.xlsx) or CSV file. PDF and Word files are not supported yet.');
  }

  // Turn the rows of the file into subjects and per-student marks, matched by roll number
  function analyzeSheet(rows, studs) {
    const head = rows[0].map((x) => String(x == null ? '' : x).trim());
    let rc = head.findIndex((x) => /roll/i.test(x)); if (rc < 0) rc = 0;
    const nc = head.findIndex((x, i) => i !== rc && /name/i.test(x));
    const skip = /^(sr\.?\s*no\.?|sr\.?|s\.?\s*no\.?|no\.?|total|percent(age)?|%|rank|grade|result|remarks?|mobile|class|std|division|div)$/i;
    const subs = [];
    head.forEach((x, i) => {
      if (i === rc || i === nc || !x || skip.test(x)) return;
      const m = x.match(/^(.*?)\s*\((\d+(?:\.\d+)?)\)\s*$/);
      subs.push({ col: i, name: (m ? m[1] : x).trim(), out: m ? m[2] : '' });
    });
    const byRoll = {}; studs.forEach((s) => { byRoll[normRoll(s.roll_no)] = s; });
    const seen = {}, out = [];
    rows.slice(1).forEach((r, k) => {
      const line = k + 2, rollRaw = String(r[rc] == null ? '' : r[rc]).trim(); if (!rollRaw) return;
      const key = normRoll(rollRaw), st = byRoll[key], cells = []; let err = null;
      if (!st) err = 'Roll ' + rollRaw + ' is not in this class (line ' + line + ')';
      else if (seen[key]) err = 'Roll ' + rollRaw + ' appears twice (line ' + line + ')';
      seen[key] = true;
      subs.forEach((sb) => {
        const raw = String(r[sb.col] == null ? '' : r[sb.col]).trim();
        if (raw === '') return cells.push({ v: null, ab: false });
        if (/^(ab|a|abs|absent)$/i.test(raw)) return cells.push({ v: null, ab: true });
        const n = Number(raw.replace(',', '.'));
        if (!isFinite(n) || n < 0) { if (!err) err = 'Marks "' + raw + '" for ' + (st ? st.roll_no : rollRaw) + ' in ' + sb.name + ' (line ' + line + ') are not valid'; return cells.push({ v: null, ab: false }); }
        cells.push({ v: Math.round(n * 100) / 100, ab: false });
      });
      out.push({ line, roll: rollRaw, st: err ? null : st, cells, err });
    });
    return { subs, rows: out };
  }

  // Totals, percent and rank for one exam (same rule as the database: equal totals share a rank)
  function rankRows(studs, subs, marks) {
    const per = {}; marks.forEach((m) => { (per[m.student_id] = per[m.student_id] || {})[m.subject] = m; });
    const outOf = subs.reduce((a, s) => a + Number(s.out_of), 0);
    const rows = studs.filter((s) => per[s.id]).map((s) => {
      let tot = 0; subs.forEach((sb) => { const m = per[s.id][sb.subject]; if (m && !m.absent) tot += Number(m.marks || 0); });
      return { s, per: per[s.id], tot: Math.round(tot * 100) / 100, pct: outOf ? Math.round(10000 * tot / outOf) / 100 : 0 };
    });
    rows.forEach((r) => { r.rank = 1 + rows.filter((x) => x.tot > r.tot).length; });
    rows.sort((a, b) => a.rank - b.rank || String(a.s.roll_no).localeCompare(String(b.s.roll_no), undefined, { numeric: true }));
    return { rows, outOf };
  }
  const cellText = (m, sb) => (!m ? '-' : m.absent ? 'AB' : nz(m.marks));

  function resultsScreen() {
    const p = state.profile, isDir = p.role === 'director';
    const allowed = isDir || !state.teacher || !state.teacher.standards || !state.teacher.standards.length ? STDS : STDS.filter((s) => state.teacher.standards.includes(s));
    const box = h('div', {}), bar = h('div', { class: 'row', style: 'margin-bottom:10px' });
    function show(t, arg) {
      state.resTab = t === 'exam' ? 'list' : t;
      const act = t === 'upload' ? 'upload' : 'list';
      bar.replaceChildren(...[['upload', 'Upload marks'], ['list', 'Class results']].map(([id, l]) => h('button', { class: 'btn ' + (act === id ? '' : 'line'), onclick: () => show(id) }, l)));
      box.replaceChildren(t === 'upload' ? uploadView() : t === 'exam' ? examView(arg) : listView());
      window.scrollTo(0, 0);
    }
    const stdSelect = (id) => h('select', { id }, h('option', { value: '' }, 'Select class'), allowed.map((s) => h('option', { value: s }, stdLabel(s))));
    const loadStudents = (std) => SB.select('students?select=id,roll_no,full_name,standard&status=eq.active&standard=eq.' + std + '&order=roll_no.asc');

    function uploadView() {
      const std = stdSelect('rs_std');
      const type = h('select', { id: 'rs_type' }, EXAM_TYPES.map((t) => h('option', { value: t }, t)));
      const title = h('input', { id: 'rs_title', placeholder: 'e.g. Unit Test 1' });
      const chapter = h('input', { id: 'rs_chapter', placeholder: 'Chapter name (for chapter tests)' }), chapBox = h('div', {}, field('Chapter', chapter));
      const date = h('input', { id: 'rs_date', type: 'date', value: todayIso(), max: todayIso() });
      const file = h('input', { id: 'rs_file', type: 'file', accept: '.xlsx,.csv,.txt' });
      const msg = h('div', {}), prev = h('div', {});
      let studs = [], raw = null, parsed = null, outInputs = [], skipBox = null;
      const syncChap = () => { chapBox.hidden = type.value !== 'Chapter test'; }; syncChap(); type.addEventListener('change', syncChap);
      const say = (kind, text) => msg.replaceChildren(text ? h('div', { class: 'msg ' + kind }, text) : '');

      function draw() {
        prev.replaceChildren(); if (!raw) return;
        if (!std.value) return prev.append(h('div', { class: 'msg info' }, 'Select the class to check the roll numbers.'));
        parsed = analyzeSheet(raw, studs); outInputs = [];
        const good = parsed.rows.filter((r) => !r.err), bad = parsed.rows.filter((r) => r.err);
        const sub = h('div', { class: 'grid' }, parsed.subs.map((sb, i) => {
          const inp = h('input', { id: 'rs_out_' + i, inputmode: 'decimal', value: sb.out, placeholder: 'Out of' });
          inp.addEventListener('input', () => { inp.value = inp.value.replace(/[^0-9.]/g, ''); }); outInputs.push(inp);
          return field(sb.name + ': out of how many marks?', inp);
        }));
        skipBox = h('input', { type: 'checkbox', id: 'rs_skip' });
        const save = h('button', { class: 'btn gold', id: 'rs_save', onclick: () => doSave(save) }, 'Save marks and make ranks');
        prev.append(
          h('div', { class: 'msg info' }, good.length + ' students matched. ' + parsed.subs.length + ' subjects found: ' + parsed.subs.map((x) => x.name).join(', ') + '.'),
          parsed.subs.length ? sub : h('div', { class: 'msg err' }, 'No subject columns found. The first row must have the subject names.'),
          bad.length ? h('div', { class: 'msg err' }, h('b', {}, bad.length + ' rows have a problem:'), h('ul', { style: 'margin:6px 0 0 18px;padding:0' }, bad.slice(0, 8).map((r) => h('li', {}, r.err)), bad.length > 8 ? h('li', {}, 'and ' + (bad.length - 8) + ' more') : null)) : null,
          bad.length ? h('label', { style: 'display:flex;gap:8px;align-items:center;color:var(--ink)' }, skipBox, 'Skip the rows with problems and save the rest') : null,
          h('div', { style: 'margin-top:10px' }, save));
      }
      async function onFile() {
        say('', ''); raw = null; prev.replaceChildren();
        const f = file.files[0]; if (!f) return;
        try { raw = await readTable(f); if (raw.length < 2) { raw = null; return say('err', 'The file has no marks. The first row should have the subject names and the next rows the students.'); } draw(); }
        catch (e) { raw = null; say('err', errText(e)); }
      }
      file.addEventListener('change', onFile);
      std.addEventListener('change', async () => {
        studs = []; say('', '');
        if (std.value) { try { studs = await loadStudents(std.value); } catch (e) { say('err', errText(e)); } }
        draw();
      });

      async function doSave(btn) {
        say('', '');
        const fail = (t) => say('err', t);
        if (!std.value) return fail('Please select the class.');
        if (!title.value.trim()) return fail('Please enter the exam name, for example Unit Test 1.');
        if (!date.value || date.value > todayIso()) return fail('Please choose a valid exam date, not in the future.');
        if (!parsed) return fail('Please choose the marks file.');
        const bad = parsed.rows.filter((r) => r.err), good = parsed.rows.filter((r) => !r.err);
        if (bad.length && !(skipBox && skipBox.checked)) return fail('Some rows have problems (shown above). Fix the file and upload it again, or tick "Skip the rows with problems".');
        const used = good.filter((r) => r.cells.some((c) => c.v != null || c.ab));
        const subjects = parsed.subs.map((sb, i) => ({ name: sb.name, i, out: Number(outInputs[i].value) })).filter((x) => used.some((r) => r.cells[x.i].v != null || r.cells[x.i].ab));
        if (!used.length || !subjects.length) return fail('No marks were found in the file.');
        const names = subjects.map((x) => x.name.toLowerCase()); if (new Set(names).size !== names.length) return fail('Two subjects have the same name. Please rename one of them in the file.');
        for (const sj of subjects) if (!(sj.out > 0)) return fail('Please enter the "Out of" marks for ' + sj.name + '.');
        for (const r of used) for (const sj of subjects) { const c = r.cells[sj.i]; if (c.v != null && c.v > sj.out) return fail('Marks ' + nz(c.v) + ' for ' + r.st.roll_no + ' in ' + sj.name + ' are more than ' + nz(sj.out) + ' (line ' + r.line + ').'); }
        btn.disabled = true; say('info', 'Saving...');
        let examId = null;
        try {
          const same = await SB.select('exams?select=id&standard=eq.' + std.value + '&exam_date=eq.' + date.value + '&title=eq.' + encodeURIComponent(title.value.trim()));
          if (same && same.length) { btn.disabled = false; return fail('An exam with this name and date already exists for this class. Delete it first or use a different name.'); }
          const ex = await SB.insert('exams', [{ standard: std.value, exam_type: type.value, title: title.value.trim(), chapter: type.value === 'Chapter test' ? (chapter.value.trim() || null) : null, exam_date: date.value, created_by: SB.userId }]);
          examId = ex[0].id;
          await SB.insert('exam_subjects', subjects.map((sj, k) => ({ exam_id: examId, subject: sj.name, out_of: sj.out, pos: k })));
          const mrows = [];
          used.forEach((r) => subjects.forEach((sj) => { const c = r.cells[sj.i]; if (c.v == null && !c.ab) return; mrows.push({ exam_id: examId, student_id: r.st.id, subject: sj.name, marks: c.ab ? null : c.v, absent: c.ab }); }));
          for (let i = 0; i < mrows.length; i += 300) await SB.upsert('marks', mrows.slice(i, i + 300), 'exam_id,student_id,subject');
          show('exam', ex[0]);
        } catch (e) {
          if (examId) { try { await SB.remove('exams?id=eq.' + examId); } catch (x) { /* nothing more to do */ } }
          btn.disabled = false; fail('Marks were not saved. ' + errText(e));
        }
      }
      const tpl = h('button', { class: 'btn line', id: 'rs_tpl', onclick: async () => {
        if (!std.value) return say('err', 'Select the class first.');
        const list = studs.length ? studs : await loadStudents(std.value);
        downloadCsv('marks-template-' + (std.value === 'MSCIT' ? 'mscit' : 'std-' + std.value) + '.csv', ['Roll No', 'Name', 'Science 1 (25)', 'Science 2 (25)', 'Maths 1 (25)', 'Maths 2 (25)', 'English (25)'], list.map((s) => [s.roll_no, s.full_name, '', '', '', '', '']));
      } }, 'Download blank sheet for this class');
      return h('div', {},
        h('div', { class: 'card' }, h('h3', {}, 'New exam'), h('div', { class: 'grid' }, field('Class', std), field('Exam type', type), field('Exam name', title), chapBox, field('Date', date)),
          h('p', { style: 'color:var(--muted);margin:10px 0 6px' }, 'The Excel or CSV file needs a "Roll No" column (B01, G01...) and one column for each subject. Write AB for an absent student. Name and total columns are ignored. You can write the marks in the heading, like "Science 1 (25)".'),
          tpl),
        h('div', { class: 'card' }, h('h3', {}, 'Marks file'), file, msg, prev));
    }

    function listView() {
      const std = stdSelect('rl_std'), box2 = h('div', { style: 'margin-top:8px' });
      std.addEventListener('change', async () => {
        box2.replaceChildren(); if (!std.value) return;
        try {
          const ex = await SB.select('exams?select=*&standard=eq.' + std.value + '&order=exam_date.desc,created_at.desc');
          box2.replaceChildren(...(ex && ex.length ? ex.map((e) => h('button', { class: 'pick', onclick: () => show('exam', e) }, h('b', {}, e.title), '  ', h('span', { style: 'color:var(--muted)' }, e.exam_type + '  |  ' + fmtDay(e.exam_date) + (e.chapter ? '  |  ' + e.chapter : '')))) : [h('div', { class: 'msg info' }, 'No exams for this class yet.')]));
        } catch (e) { box2.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
      });
      return h('div', {}, h('div', { style: 'max-width:260px' }, std), box2);
    }

    function examView(ex) {
      const out = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
      (async () => {
        try {
          const [subs, marks, studs] = await Promise.all([SB.select('exam_subjects?select=subject,out_of&exam_id=eq.' + ex.id + '&order=pos.asc,subject.asc'), SB.select('marks?select=student_id,subject,marks,absent&exam_id=eq.' + ex.id), loadStudents(ex.standard)]);
          let contacts = {}; try { (await SB.select('student_contacts?select=student_id,mobile,parent_mobile,parent_name') || []).forEach((c) => { contacts[c.student_id] = c; }); } catch (e) { contacts = {}; }
          draw(subs || [], marks || [], studs || [], contacts);
        } catch (e) { out.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
      })();
      function draw(subs, marks, studs, contacts) {
        const R = rankRows(studs, subs, marks), rows = R.rows, n = rows.length;
        const head = ['Rank', 'Roll', 'Name'].concat(subs.map((s) => s.subject + ' (' + nz(s.out_of) + ')'), ['Total (' + nz(R.outOf) + ')', 'Percent']);
        const report = h('div', { id: 'res_report' }, h('h3', {}, ex.title + ': ' + stdLabel(ex.standard)), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, ex.exam_type + (ex.chapter ? ', ' + ex.chapter : '') + ', ' + fmtDay(ex.exam_date) + '. ' + n + ' students.'),
          h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, head.map((x) => h('th', {}, x)))),
            h('tbody', {}, rows.map((r) => h('tr', {}, h('td', {}, h('b', {}, String(r.rank)), r.rank === 1 ? h('span', { class: 'top-badge' }, 'Topper') : null), h('td', {}, r.s.roll_no), h('td', {}, r.s.full_name), subs.map((sb) => h('td', {}, cellText(r.per[sb.subject], sb))), h('td', {}, h('b', {}, nz(r.tot))), h('td', {}, nz(r.pct) + '%')))))));
        const csv = () => downloadCsv('result-' + (ex.standard === 'MSCIT' ? 'mscit' : 'std-' + ex.standard) + '-' + ex.title.replace(/[^A-Za-z0-9]+/g, '-') + '.csv', head, rows.map((r) => [r.rank, r.s.roll_no, r.s.full_name].concat(subs.map((sb) => cellText(r.per[sb.subject], sb)), [r.tot, r.pct])));
        const msgFor = (r) => {
          const c = contacts[r.s.id]; if (!c) return null; const num = c.parent_mobile || c.mobile; if (!num) return null;
          const t = 'नमस्कार ' + (c.parent_name || 'पालक') + ', ' + r.s.full_name + ' (' + stdLabel(ex.standard) + ') याचा "' + ex.title + '" (' + fmtDay(ex.exam_date) + ') चा निकाल:\n' + subs.map((sb) => sb.subject + ': ' + cellText(r.per[sb.subject], sb) + '/' + nz(sb.out_of)).join('\n') + '\nएकूण: ' + nz(r.tot) + '/' + nz(R.outOf) + '\nटक्केवारी: ' + nz(r.pct) + '%\nवर्गात क्रमांक: ' + r.rank + ' (एकूण ' + n + ' विद्यार्थी)\n- संस्कृती क्लासेस, सोमठाणे';
          return 'https://wa.me/91' + num + '?text=' + encodeURIComponent(t);
        };
        const sendable = rows.filter((r) => msgFor(r));
        const plain = 'Sanskruti Classes: ' + ex.title + ', ' + stdLabel(ex.standard) + ', ' + fmtDay(ex.exam_date) + '\n' + rows.map((r) => r.rank + '. ' + r.s.roll_no + ' ' + r.s.full_name + ': ' + nz(r.tot) + '/' + nz(R.outOf) + ' (' + nz(r.pct) + '%)').join('\n');
        const copied = h('span', { style: 'color:var(--ok);margin-left:8px' });
        const del = h('div', { style: 'margin-top:12px' });
        const askDel = () => del.replaceChildren(h('div', { class: 'msg err' }, 'Delete this exam and all its marks?'), h('div', { class: 'row' }, h('button', { class: 'btn red', id: 'res_del_yes', onclick: async () => { try { await SB.remove('exams?id=eq.' + ex.id); show('list'); } catch (e) { del.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } } }, 'Yes, delete'), h('button', { class: 'btn line', onclick: () => del.replaceChildren(h('button', { class: 'btn line', onclick: askDel }, 'Delete this exam')) }, 'No')));
        if (isDir) del.append(h('button', { class: 'btn line', id: 'res_del', onclick: askDel }, 'Delete this exam'));
        out.replaceChildren(
          h('div', { class: 'row', style: 'margin-bottom:10px' }, h('button', { class: 'btn line', onclick: () => show('list') }, 'Back')),
          h('div', { class: 'card' }, report, h('div', { class: 'row', style: 'margin-top:10px' },
            h('button', { class: 'btn', id: 'res_csv', onclick: csv }, 'Download Excel (CSV)'), h('button', { class: 'btn line', onclick: () => printNode(report, true) }, 'Print or save as PDF'),
            h('button', { class: 'btn line', id: 'res_copy', onclick: async () => { try { await navigator.clipboard.writeText(plain); copied.textContent = 'Copied. You can paste it in WhatsApp.'; } catch (e) { copied.textContent = 'Could not copy. Please select the table instead.'; } } }, 'Copy result list'), copied)),
          sendable.length ? h('div', { class: 'card' }, h('h3', {}, 'Send result to parents'), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'Each button opens WhatsApp with a ready Marathi message that has the marks, percent and rank of that student. You press Send yourself.'),
            h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('tbody', {}, sendable.map((r) => h('tr', {}, h('td', {}, r.s.roll_no + '  ' + r.s.full_name), h('td', {}, nz(r.pct) + '%, rank ' + r.rank), h('td', {}, h('a', { class: 'btn line', href: msgFor(r), target: '_blank', rel: 'noopener', style: 'text-decoration:none;padding:6px 10px' }, 'Send')))))))) : null,
          del);
      }
      return out;
    }
    setTimeout(() => show(state.resTab === 'list' ? 'list' : 'upload'), 0);
    return h('div', {}, h('h2', {}, 'Results'), bar, box);
  }

  // Student: own results with percent and rank
  function myResultsScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    SB.rpc('my_results').then((rows) => {
      rows = rows || [];
      if (!rows.length) return box.replaceChildren(h('div', { class: 'msg info' }, 'No results yet.'));
      const order = [], by = {};
      rows.forEach((r) => { if (!by[r.exam_id]) { by[r.exam_id] = { r, items: [] }; order.push(r.exam_id); } by[r.exam_id].items.push(r); });
      box.replaceChildren(...order.map((id) => {
        const { r, items } = by[id];
        return h('div', { class: 'card' }, h('h3', {}, r.title), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, r.exam_type + (r.chapter ? ', ' + r.chapter : '') + ', ' + fmtDay(r.exam_date)),
          h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('tbody', {}, items.map((it) => h('tr', {}, h('td', {}, it.subject), h('td', { style: 'text-align:right' }, (it.absent ? 'AB' : nz(it.marks)) + ' / ' + nz(it.out_of))))))),
          h('div', { class: 'row', style: 'margin-top:10px;gap:18px' }, h('div', {}, h('small', {}, 'Total'), h('div', {}, h('b', {}, nz(r.total) + ' / ' + nz(r.total_out_of)))), h('div', {}, h('small', {}, 'Percent'), h('div', {}, h('b', {}, nz(r.percent) + '%'))), h('div', {}, h('small', {}, 'Rank'), h('div', {}, h('b', {}, r.rank + ' of ' + r.class_size)))));
      }));
    }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'My results'), box);
  }


  // ---- study material, PYQ papers: folders, upload, viewer ----
  const MEDIUM_LIST = ['Marathi medium', 'Semi-English medium', 'English medium'];
  const SUBJECTS_JR = ['Marathi', 'Hindi', 'English', 'Science', 'Mathematics', 'Social Science']; // Std 5 to 8
  const SUBJECTS_SR = ['Marathi', 'Hindi', 'English', 'Science 1', 'Science 2', 'Mathematics 1', 'Mathematics 2', 'History', 'Geography']; // Std 9 and 10
  const subjectsFor = (std) => (std === 'MSCIT' ? [] : ['5', '6', '7', '8'].includes(std) ? SUBJECTS_JR : SUBJECTS_SR);
  const MAX_FILE = 50 * 1024 * 1024;
  const safeName = (n) => String(n).replace(/[^A-Za-z0-9._-]+/g, '_').replace(/^_+|_+$/g, '') || 'file';
  const newId = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(16) + Math.random().toString(16).slice(2));
  const extOf = (p) => { const m = String(p).match(/\.([A-Za-z0-9]+)$/); return m ? m[1].toLowerCase() : ''; };

  async function saveBlob(blob, name) {
    const url = URL.createObjectURL(blob), a = h('a', { href: url, download: name });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 8000);
  }
  async function downloadFile(path, name) {
    const blob = await SB.fileBlob('materials', path);
    await saveBlob(blob, safeName(name) + (extOf(path) ? '.' + extOf(path) : ''));
  }

  // A viewer that draws the PDF pages inside the app, so a view-only file shows no download button
  let pdfLib = null;
  async function loadPdfLib() {
    if (!pdfLib) { pdfLib = await import('./pdf.min.js'); pdfLib.GlobalWorkerOptions.workerSrc = new URL('./pdf.worker.min.js', location.href).href; }
    return pdfLib;
  }
  function openViewer(title, path, canDownload) {
    const body = h('div', { class: 'viewer-body' }, h('div', { class: 'viewer-msg' }, 'Opening...'));
    const close = () => { ov.remove(); document.body.classList.remove('viewing'); };
    const ov = h('div', { class: 'viewer', oncontextmenu: (e) => { if (!canDownload) e.preventDefault(); } },
      h('div', { class: 'viewer-top' }, h('b', {}, title), h('span', { style: 'flex:1' }),
        canDownload ? h('button', { class: 'btn gold', onclick: () => downloadFile(path, title).catch((e) => alert(errText(e))) }, 'Download') : null,
        h('button', { class: 'btn line', id: 'viewer_close', onclick: close }, 'Close')), body);
    document.body.append(ov); document.body.classList.add('viewing');
    (async () => {
      try {
        const blob = await SB.fileBlob('materials', path), ext = extOf(path);
        if (ext === 'pdf') {
          const lib = await loadPdfLib();
          const doc = await lib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise;
          const width = Math.max(240, Math.min(body.clientWidth - 16, 900)), dpr = Math.min(window.devicePixelRatio || 1, 2);
          const p1 = await doc.getPage(1), v1 = p1.getViewport({ scale: 1 }), h1 = Math.round(v1.height * width / v1.width);
          body.replaceChildren(); const holders = [];
          for (let i = 1; i <= doc.numPages; i++) { const w = h('div', { class: 'pg', 'data-n': String(i), style: 'width:' + width + 'px;height:' + h1 + 'px' }); holders.push(w); body.append(w); }
          const draw = async (w) => {
            if (w.dataset.done) return; w.dataset.done = '1';
            const page = await doc.getPage(Number(w.dataset.n)), vp0 = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: width / vp0.width });
            const cv = document.createElement('canvas'); cv.width = Math.floor(vp.width * dpr); cv.height = Math.floor(vp.height * dpr); cv.style.width = Math.floor(vp.width) + 'px'; cv.style.height = Math.floor(vp.height) + 'px';
            w.style.height = Math.floor(vp.height) + 'px'; w.replaceChildren(cv);
            await page.render({ canvasContext: cv.getContext('2d'), canvas: cv, viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise;
          };
          if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) draw(e.target); }), { root: body, rootMargin: '900px 0px' }); holders.forEach((w) => io.observe(w)); }
          else for (const w of holders) await draw(w);
        } else if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext)) {
          body.replaceChildren(h('img', { src: URL.createObjectURL(blob), class: 'viewer-img', alt: title }));
        } else if (canDownload) {
          await saveBlob(blob, safeName(title) + '.' + ext); body.replaceChildren(h('div', { class: 'viewer-msg' }, 'This file type opens in another app, so it was downloaded.'));
        } else body.replaceChildren(h('div', { class: 'viewer-msg' }, 'This type of file cannot be shown inside the app.'));
      } catch (e) { body.replaceChildren(h('div', { class: 'viewer-msg' }, 'Could not open the file. ' + errText(e))); }
    })();
  }

  // A list of the class students with tick boxes (used to choose who may download)
  function studentPicker(preset) {
    const chosen = new Set(preset || []), list = h('div', { class: 'picker' }), q = h('input', { placeholder: 'Search student', style: 'margin-bottom:6px' });
    let studs = [];
    const drawList = () => {
      const t = q.value.trim().toLowerCase();
      list.replaceChildren(...(studs.length ? studs.filter((s) => !t || (s.roll_no + ' ' + s.full_name).toLowerCase().includes(t)).map((s) => {
        const cb = h('input', { type: 'checkbox' }); cb.checked = chosen.has(s.id);
        cb.addEventListener('change', () => { cb.checked ? chosen.add(s.id) : chosen.delete(s.id); count.textContent = chosen.size + ' selected'; });
        return h('label', { class: 'pk-row' }, cb, h('span', {}, s.roll_no + '  ' + s.full_name));
      }) : [h('div', { style: 'color:var(--muted);padding:6px' }, 'Select a class to see students.')]));
    };
    const count = h('span', { style: 'color:var(--muted);margin-left:10px' }, chosen.size + ' selected');
    const all = h('button', { type: 'button', class: 'btn line', style: 'padding:6px 10px', onclick: () => { studs.forEach((s) => chosen.add(s.id)); drawList(); count.textContent = chosen.size + ' selected'; } }, 'Select all');
    const none = h('button', { type: 'button', class: 'btn line', style: 'padding:6px 10px;margin-left:6px', onclick: () => { chosen.clear(); drawList(); count.textContent = '0 selected'; } }, 'Clear');
    q.addEventListener('input', drawList); drawList();
    return { node: h('div', {}, q, h('div', { style: 'margin-bottom:6px' }, all, none, count), list),
      async load(std) { studs = std ? (await SB.select('students?select=id,roll_no,full_name&status=eq.active&standard=eq.' + std + '&order=roll_no.asc')) || [] : []; drawList(); },
      ids: () => Array.from(chosen) };
  }

  const MODES = [['none', 'View only (no download)'], ['all', 'All students of the class can download'], ['selected', 'Only the students I select can download']];

  function materialScreen(cfg) {
    const p = state.profile, isDir = p.role === 'director', isStu = p.role === 'student';
    const box = h('div', {}), bar = h('div', { class: 'row', style: 'margin-bottom:10px' });
    const nav = { std: null, medium: null, subject: null }; let mode = 'browse', me = null, rows = [], loaded = false;
    const catQuery = 'category=in.(' + cfg.cats.map((c) => encodeURIComponent('"' + c + '"')).join(',') + ')';

    async function loadRows() {
      rows = []; if (!nav.std) return;
      rows = (await SB.select('materials?select=*&standard=eq.' + nav.std + '&' + catQuery + '&order=created_at.desc')) || [];
    }
    const inFolder = (m) => (nav.std === 'MSCIT' || ((!nav.medium || !m.medium || m.medium === nav.medium) && (!nav.subject || m.subject === nav.subject)));
    async function go(patch) { Object.assign(nav, patch); if ('std' in patch) await loadRows(); draw(); }

    function crumbs() {
      const parts = [];
      if (isDir && nav.std) parts.push(['Classes', () => go({ std: null, medium: null, subject: null })]);
      if (nav.std) parts.push([stdLabel(nav.std), () => go({ medium: null, subject: null })]);
      if (nav.medium) parts.push([nav.medium, () => go({ subject: null })]);
      if (nav.subject) parts.push([nav.subject, null]);
      return h('div', { class: 'crumbs' }, parts.map(([t, f], i) => h('span', {}, i ? '  /  ' : '', f ? h('a', { href: '#', onclick: (e) => { e.preventDefault(); f(); } }, t) : h('b', {}, t))));
    }
    const folder = (label, n, fn) => h('button', { class: 'pick folder', onclick: fn }, h('b', {}, label), h('span', { style: 'color:var(--muted);margin-left:8px' }, n + (n === 1 ? ' file' : ' files')));

    function draw() {
      bar.replaceChildren(...(isDir ? [['browse', 'Browse'], ['upload', 'Upload files']].map(([id, l]) => h('button', { class: 'btn ' + (mode === id ? '' : 'line'), onclick: () => { mode = id; draw(); } }, l)) : []));
      box.replaceChildren(mode === 'upload' ? uploadForm() : browse());
    }
    function browse() {
      const out = h('div', {}, crumbs());
      if (!nav.std) {
        STDS.forEach((s) => out.append(h('button', { class: 'pick folder', onclick: () => go({ std: s, medium: null, subject: null }) }, h('b', {}, stdLabel(s)))));
        return out;
      }
      if (nav.std !== 'MSCIT' && !nav.medium) {
        const mediums = isStu && me && me.medium ? [me.medium] : MEDIUM_LIST;
        mediums.forEach((md) => out.append(folder(md, rows.filter((m) => !m.medium || m.medium === md).length, () => go({ medium: md }))));
        return out;
      }
      if (nav.std !== 'MSCIT' && !nav.subject) {
        subjectsFor(nav.std).forEach((sj) => out.append(folder(sj, rows.filter((m) => (!m.medium || m.medium === nav.medium) && m.subject === sj).length, () => go({ subject: sj }))));
        return out;
      }
      const list = rows.filter(inFolder);
      if (!list.length) { out.append(h('div', { class: 'msg info' }, 'No files here yet.')); return out; }
      const holder = h('div', {}); out.append(holder);
      list.forEach((m) => holder.append(fileCard(m, holder)));
      return out;
    }

    function fileCard(m, holder) {
      const dl = isDir || m.download_mode === 'all', needCheck = !isDir && m.download_mode === 'selected';
      const btns = h('div', { class: 'row', style: 'margin-top:8px' }), extra = h('div', {});
      const card = h('div', { class: 'card' }, h('b', {}, m.title), h('div', { style: 'color:var(--muted);font-size:13px;margin-top:2px' }, [m.category, m.chapter].filter(Boolean).join('  |  ') + (isDir ? '  |  ' + (m.download_mode === 'all' ? 'All can download' : m.download_mode === 'selected' ? 'Selected can download' : 'View only') : '')), btns, extra);
      const mk = (canDl) => {
        btns.replaceChildren(...[
          m.file_path ? h('button', { class: 'btn', onclick: () => openViewer(m.title, m.file_path, canDl) }, 'Open') : (m.link ? h('a', { class: 'btn', href: m.link, target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'Open link') : null),
          m.file_path && canDl ? h('button', { class: 'btn line', onclick: async (e) => { e.target.disabled = true; try { await downloadFile(m.file_path, m.title); } catch (x) { extra.replaceChildren(h('div', { class: 'msg err' }, errText(x))); } e.target.disabled = false; } }, 'Download') : null,
          isDir ? h('button', { class: 'btn line', onclick: () => accessPanel(m, extra) }, 'Access') : null,
          isDir ? h('button', { class: 'btn line', onclick: () => askDelete(m, extra) }, 'Delete') : null].filter(Boolean));
      };
      mk(dl);
      if (needCheck) SB.rpc('can_download_material', { p_material: m.id }).then((ok) => mk(ok === true), () => {});
      return card;
    }
    async function accessPanel(m, extra) {
      extra.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const cur = ((await SB.select('material_downloads?select=student_id&material_id=eq.' + m.id)) || []).map((x) => x.student_id);
        const picker = studentPicker(cur), sel = h('select', {}, MODES.map(([v, l]) => h('option', { value: v }, l))), pbox = h('div', { hidden: true }, picker.node), msg = h('div', {});
        sel.value = m.download_mode; const sync = () => { pbox.hidden = sel.value !== 'selected'; }; sel.addEventListener('change', sync); sync(); await picker.load(m.standard);
        extra.replaceChildren(h('div', { style: 'margin-top:10px' }, field('Who can download this file?', sel), pbox, msg, h('div', { class: 'row', style: 'margin-top:8px' },
          h('button', { class: 'btn gold', onclick: async () => {
            try {
              // the same file can sit in several medium folders: the rule is applied to all of them
              const ids = m.file_path ? ((await SB.select('materials?select=id&file_path=eq.' + encodeURIComponent(m.file_path))) || []).map((x) => x.id) : [m.id];
              if (!ids.includes(m.id)) ids.push(m.id);
              await SB.update('materials?id=in.(' + ids.join(',') + ')', { download_mode: sel.value });
              rows.forEach((x) => { if (ids.includes(x.id)) x.download_mode = sel.value; });
              await SB.remove('material_downloads?material_id=in.(' + ids.join(',') + ')');
              if (sel.value === 'selected' && picker.ids().length) await SB.insert('material_downloads', ids.flatMap((id) => picker.ids().map((sid) => ({ material_id: id, student_id: sid }))));
              draw();
            } catch (e) { msg.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
          } }, 'Save'), h('button', { class: 'btn line', onclick: () => extra.replaceChildren() }, 'Cancel'))));
      } catch (e) { extra.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function askDelete(m, extra) {
      extra.replaceChildren(h('div', { class: 'msg err', style: 'margin-top:10px' }, 'Delete "' + m.title + '"?'), h('div', { class: 'row' },
        h('button', { class: 'btn red', onclick: async () => {
          try {
            await SB.remove('materials?id=eq.' + m.id);
            if (m.file_path) { const same = await SB.select('materials?select=id&file_path=eq.' + encodeURIComponent(m.file_path)); if (!same || !same.length) { try { await SB.removeFiles('materials', [m.file_path]); } catch (e) { /* the row is gone; the file can be removed later */ } } }
            rows = rows.filter((x) => x.id !== m.id); draw();
          } catch (e) { extra.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
        } }, 'Yes, delete'), h('button', { class: 'btn line', onclick: () => extra.replaceChildren() }, 'No')));
    }

    function uploadForm() {
      const std = h('select', { id: 'mu_std' }, h('option', { value: '' }, 'Select class'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
      const subj = h('select', { id: 'mu_subj' });
      const fillSubj = () => { const keep = subj.value; subj.replaceChildren(h('option', { value: '' }, 'Select subject'), ...subjectsFor(std.value || nav.std).map((s) => h('option', { value: s }, s))); if (subjectsFor(std.value || nav.std).includes(keep)) subj.value = keep; };
      const cat = h('select', { id: 'mu_cat' }, cfg.cats.map((c) => h('option', { value: c }, c)));
      const chapter = h('input', { id: 'mu_chapter', placeholder: 'Optional, e.g. Chapter 3 Real numbers' });
      const title = h('input', { id: 'mu_title', placeholder: 'Used when you add one file. Many files use their file names.' });
      const mode2 = h('select', { id: 'mu_mode' }, MODES.map(([v, l]) => h('option', { value: v }, l)));
      const file = h('input', { id: 'mu_file', type: 'file', multiple: true, accept: '.pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx' });
      const mcs = MEDIUM_LIST.map((md) => { const cb = h('input', { type: 'checkbox', value: md }); return cb; });
      const medBox = h('div', {}, h('label', {}, 'Folders (medium). The file is added to every folder you tick'), h('div', { class: 'row', style: 'gap:14px' }, MEDIUM_LIST.map((md, i) => h('label', { style: 'display:flex;gap:6px;align-items:center;margin:0;color:var(--ink)' }, mcs[i], md))));
      const subjBox = h('div', {}, field('Subject folder', subj));
      const picker = studentPicker([]), pbox = h('div', { hidden: true }, picker.node), msg = h('div', {});
      std.value = nav.std || ''; if (nav.medium) mcs[MEDIUM_LIST.indexOf(nav.medium)].checked = true; else if (!nav.std || nav.std !== 'MSCIT') mcs.forEach((c) => { c.checked = true; }); fillSubj(); if (nav.subject) subj.value = nav.subject;
      const sync = () => { const ms = std.value === 'MSCIT'; medBox.hidden = ms; subjBox.hidden = ms; pbox.hidden = mode2.value !== 'selected'; };
      std.addEventListener('change', async () => { fillSubj(); sync(); try { await picker.load(std.value); } catch (e) { /* the list stays empty */ } }); mode2.addEventListener('change', sync); sync(); picker.load(std.value).catch(() => {});
      const say = (kind, t) => msg.replaceChildren(t ? h('div', { class: 'msg ' + kind }, t) : '');
      const go2 = h('button', { class: 'btn gold', id: 'mu_save', onclick: async () => {
        say('', ''); const files = Array.from(file.files), ms = std.value === 'MSCIT', mediums = ms ? [null] : mcs.filter((c) => c.checked).map((c) => c.value);
        if (!std.value) return say('err', 'Please select the class.');
        if (!ms && !mediums.length) return say('err', 'Please tick at least one medium folder.');
        if (!ms && !subj.value) return say('err', 'Please select the subject folder.');
        if (!files.length) return say('err', 'Please choose the file or files.');
        const big = files.find((f) => f.size > MAX_FILE); if (big) return say('err', big.name + ' is larger than 50 MB. Please make it smaller.');
        if (mode2.value === 'selected' && !picker.ids().length) return say('err', 'Please select at least one student who may download, or choose another download option.');
        go2.disabled = true; let done = 0;
        try {
          for (const f of files) {
            say('info', 'Uploading ' + (done + 1) + ' of ' + files.length + ': ' + f.name);
            const path = newId() + '/' + safeName(f.name); await SB.upload('materials', path, f);
            try {
              const ttl = files.length === 1 && title.value.trim() ? title.value.trim() : f.name.replace(/\.[^.]+$/, '');
              const ins = await SB.insert('materials', mediums.map((md) => ({ title: ttl, subject: ms ? null : subj.value, chapter: chapter.value.trim() || null, category: cat.value, standard: std.value, medium: md, file_path: path, download_mode: mode2.value, created_by: SB.userId })));
              if (mode2.value === 'selected') await SB.insert('material_downloads', ins.flatMap((r) => picker.ids().map((sid) => ({ material_id: r.id, student_id: sid }))));
            } catch (e) { try { await SB.removeFiles('materials', [path]); } catch (x) { /* nothing more to do */ } throw e; }
            done++;
          }
          say('ok', done + (done === 1 ? ' file' : ' files') + ' added.'); file.value = ''; title.value = '';
          nav.std = std.value; await loadRows();
        } catch (e) { say('err', done + ' of ' + files.length + ' files were added. Stopped at a file: ' + errText(e)); }
        go2.disabled = false;
      } }, 'Upload');
      return h('div', { class: 'card' }, h('h3', {}, 'Add files'), h('div', { class: 'grid' }, field('Class', std), subjBox, field('Type', cat), field('Chapter', chapter), field('Title', title), field('Downloads', mode2)), medBox, pbox, h('div', { style: 'margin-top:10px' }, field('Files (PDF, image, Word, Excel...). You can choose many at once', file)), msg, h('div', { style: 'margin-top:10px' }, go2));
    }

    (async () => {
      try {
        if (isStu) { const s = await SB.select('students?select=standard,medium'); me = s && s[0]; if (!me) { box.replaceChildren(h('div', { class: 'msg info' }, 'No class found for your login.')); return; } nav.std = me.standard; if (me.medium) nav.medium = me.medium; await loadRows(); if (me.standard === 'MSCIT') { nav.medium = null; } }
        loaded = true; draw();
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    })();
    return h('div', {}, h('h2', {}, cfg.title), bar, box);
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

  function moreScreen() {
    return h('div', {}, h('h2', {}, 'More'), (state.more || []).map(([id, l]) => h('button', { class: 'pick folder', onclick: () => { state.tab = id; render(); } }, h('b', {}, l))));
  }
  function render() {
    const p = state.profile; if (!p) return loginScreen();
    if (p.must_change_password) return shell(changePasswordScreen(true), null);
    const canAtt = p.role === 'director' || (p.role === 'teacher' && state.teacher && (state.teacher.perms || []).includes('attendance') && (state.teacher.perms || []).includes('view_students'));
    const canRes = p.role === 'teacher' && state.teacher && (state.teacher.perms || []).includes('marks') && (state.teacher.perms || []).includes('view_students');
    const prim = p.role === 'director' ? [['home', 'Home'], ['students', 'Students'], ['attendance', 'Attendance'], ['fees', 'Fees']]
      : p.role === 'teacher' ? [['home', 'Home'], canAtt ? ['attendance', 'Attendance'] : null, canRes ? ['results', 'Results'] : null].filter(Boolean)
      : [['home', 'Home'], ['attendance', 'Attendance'], ['fees', 'Fees'], ['results', 'Results']];
    state.more = p.role === 'director' ? [['admission', 'Admission'], ['results', 'Results'], ['material', 'Study material'], ['pyq', 'PYQ question papers'], ['profile', 'Profile']]
      : p.role === 'teacher' ? [['profile', 'Profile']]
      : [['material', 'Study material'], ['pyq', 'PYQ question papers'], ['profile', 'Profile']];
    const onMore = state.tab === 'more' || state.more.some(([id]) => id === state.tab);
    const nav = prim.map(([id, l]) => [id, l, state.tab === id]).concat([['more', 'More', onMore]]);
    const screens = { home: homeScreen, admission: admissionScreen, students: studentsScreen, attendance: p.role === 'student' ? myAttendanceScreen : attendanceScreen, fees: p.role === 'student' ? myFeesScreen : feesScreen, results: p.role === 'student' ? myResultsScreen : resultsScreen, profile: profileScreen, more: moreScreen, material: () => materialScreen({ title: 'Study material', cats: ['Notes', 'Free Materials', 'Books', 'PYQ', 'Test Series'] }), pyq: () => materialScreen({ title: 'PYQ question papers', cats: ['PYQ Paper'] }) };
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
