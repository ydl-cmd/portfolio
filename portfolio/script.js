{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = '#e10613', R2 = '#ff2a36', G = '#3a3a3a', W = '#d9d9d9';
  const txt = (x, y, t, c = W, s = 11) => `<text x="${x}" y="${y}" fill="${c}" stroke="none" font-family="Inter,sans-serif" font-size="${s}" font-weight="700">${t}</text>`;

  /* ---------- Projects (from resume) ---------- */
  const projects = [
    {
      title: 'Stereo Audio Amplifier', tag: 'Analog electronics',
      points: ['Designed and assembled a functional stereo amplifier system', 'Applied knowledge in analog electronics and circuit troubleshooting', 'Tested and improved audio signal performance'],
      tools: ['Analog electronics', 'Signal amplification', 'Circuit testing'],
      art: `<svg viewBox="0 0 320 200"><g stroke="${R}" stroke-width="2.5">
        <rect x="34" y="70" width="26" height="60" rx="3"/><path d="M60 70 96 42v116L60 130"/>
        <path class="pulse" d="M110 78q14 22 0 44"/><path class="pulse" d="M122 64q24 36 0 72" style="animation-delay:.4s"/></g>
        <g stroke="${W}" stroke-width="2"><path d="M150 74q10-26 20 0t20 0 20 0 20 0 20 0 20 0 20 0"/><path d="M150 132q10-18 20 0t20 0 20 0 20 0 20 0 20 0 20 0" stroke="${R2}"/></g>
        ${txt(150, 52, 'L')}${txt(150, 112, 'R', R2)}<line x1="150" y1="166" x2="290" y2="166" stroke="${G}"/>${txt(150, 184, 'STEREO OUT', '#777', 10)}</svg>`
    },
    {
      title: 'Ball and Beam Balance (PID)', tag: 'Control systems',
      points: ['Developed a control system using a PID algorithm to stabilize a ball on a beam', 'Integrated sensor and microcontroller-based control logic', 'Tuned system parameters to improve stability and response time'],
      tools: ['PID control', 'Arduino', 'Sensor feedback', 'Servo motor control'],
      art: `<svg viewBox="0 0 320 200"><path d="M24 40h92" stroke="${G}" stroke-dasharray="4 4"/><path d="M24 70c14-60 26 20 38-18s22 18 32-12 16-2 22-0" stroke="${R2}" stroke-width="2"/>
        ${txt(24, 28, 'SETPOINT', '#777', 9)}<g class="rock"><rect x="60" y="128" width="200" height="8" rx="2" stroke="${W}" stroke-width="2"/><circle class="roll" cx="160" cy="114" r="13" fill="${R}" stroke="none"/></g>
        <path d="M144 184h32l-16-48z" stroke="${R}" stroke-width="2.5"/><rect x="40" y="150" width="34" height="26" rx="3" stroke="${G}" stroke-width="2"/><path d="M57 150v-14" stroke="${G}" stroke-width="2"/>${txt(36, 194, 'SERVO', '#777', 9)}</svg>`
    },
    {
      title: 'Light & Darkness Sensing Circuit', tag: 'Automatic switching',
      points: ['Designed and built an automatic light switching circuit using a transistor and photoresistor', 'Implemented light and darkness sensing for automatic control', 'Applied basic electronics principles in transistor switching and circuit design'],
      tools: ['Photoresistor (LDR)', 'Transistor switching', 'Circuit design'],
      art: `<svg viewBox="0 0 320 200"><g stroke="${W}" stroke-width="2"><circle cx="78" cy="104" r="28"/><path d="M58 104l5-8 8 16 8-16 8 16 8-16 3 8"/><path d="M40 52l16 16M54 44l14 16" stroke="${R2}"/></g>
        <path class="dash" d="M106 104h36M178 104h30" stroke="${R}" stroke-width="2"/><g stroke="${W}" stroke-width="2"><circle cx="160" cy="104" r="18"/><path d="M154 92v24M154 100l12-8M154 108l12 8"/></g>
        <g stroke="${R}" stroke-width="2.5"><circle cx="240" cy="92" r="26" fill="rgba(225,6,19,.18)" class="pulse"/><rect x="230" y="120" width="20" height="16" rx="2"/><path class="pulse" d="M240 50v-12M276 92h12M204 92h-12M265 66l9-9M215 66l-9-9"/></g>
        ${txt(54, 160, 'LDR', '#777', 10)}${txt(146, 146, 'NPN', '#777', 10)}${txt(222, 160, 'AUTO ON', R2, 10)}</svg>`
    },
    {
      title: 'Cetso Sanctions Portal', tag: 'PHP & MySQL web system',
      points: ['Developed a PHP and MySQL based sanctions management system', 'Student and admin accounts with role-based access', 'Sanction creation and student sanction tracking'],
      tools: ['PHP', 'MySQL', 'Role-based access', 'Database management'],
      art: `<svg viewBox="0 0 320 200"><rect x="36" y="26" width="248" height="152" rx="6" stroke="${W}" stroke-width="2"/><path d="M36 46h248" stroke="${G}" stroke-width="2"/>
        <circle cx="48" cy="36" r="3" fill="${R}" stroke="none"/><circle cx="58" cy="36" r="3" fill="${G}" stroke="none"/><rect x="36" y="46" width="58" height="132" fill="#151515" stroke="none"/>
        <g stroke="${G}" stroke-width="5"><path d="M46 64h34M46 80h26M46 96h30"/></g><rect x="106" y="58" width="52" height="16" rx="8" fill="${R}" stroke="none"/>${txt(116, 70, 'ADMIN', '#fff', 9)}
        <rect x="164" y="58" width="60" height="16" rx="8" stroke="${G}"/>${txt(172, 70, 'STUDENT', '#999', 9)}
        <g stroke-width="2">${[92, 112, 132, 152].map((y, i) => `<path d="M106 ${y}h120" stroke="${G}"/><rect x="236" y="${y - 7}" width="36" height="12" rx="6" stroke="none" fill="${i % 2 ? '#2a2a2a' : R}" class="${i === 0 ? 'pulse' : ''}"/>`).join('')}</g></svg>`
    },
    {
      title: 'Logic and Design', tag: 'Digital logic circuits',
      points: ['Designed and assembled digital logic circuits using breadboards, ICs, resistors, LEDs and jumper wires', 'Applied fundamental digital electronics concepts, including logic gates and circuit connections', 'Developed and tested hardware circuit configurations that perform specific logic operations and produce the expected outputs'],
      tools: ['Logic gates', 'Integrated circuits', 'Breadboarding', 'Logic testing'],
      art: `<svg viewBox="0 0 320 200"><g fill="#262626" stroke="none">${Array.from({ length: 60 }, (_, i) => `<circle cx="${24 + (i % 15) * 20}" cy="${168 + Math.floor(i / 15) * 8}" r="1.6"/>`).join('')}</g>
        <g stroke="${W}" stroke-width="2.2"><path d="M70 40h28a26 26 0 0 1 0 52H70z"/><path d="M70 108q14 26 0 52h24q26-4 38-26-12-22-38-26z"/></g>
        <g stroke="${R}" stroke-width="2"><path d="M36 54h34M36 78h34M36 120h38M36 148h38"/><path class="dash" d="M124 66h40v34h30M132 134h32v-26h30"/></g>
        <path d="M194 92h28l24 12-24 12h-28z" stroke="${W}" stroke-width="2.2"/><path d="M246 104h20" stroke="${R}" stroke-width="2"/>
        <circle cx="282" cy="104" r="12" fill="${R2}" stroke="none" class="pulse"/>${txt(78, 70, 'AND', '#999', 10)}${txt(84, 138, 'OR', '#999', 10)}${txt(200, 108, 'AND', '#999', 9)}</svg>`
    }
  ];
  const track = $('#track');
  track.innerHTML = projects.map((p, i) => `
    <button class="card" data-i="${i}" aria-label="Open project: ${p.title}">
      <div class="art">${p.art}</div>
      <div class="meta"><span class="num">${String(i + 1).padStart(2, '0')}</span><span><b>${p.title}</b><small>${p.tag}</small></span><span class="go">&rarr;</span></div>
    </button>`).join('');

  const modal = $('#modal'), body = $('#modalBody');
  track.addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c) return;
    const p = projects[+c.dataset.i];
    body.innerHTML = `<div class="art">${p.art}</div><div class="in"><small>${p.tag}</small><h2>${p.title}</h2>
      <ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul><div class="chips">${p.tools.map(t => `<span>${t}</span>`).join('')}</div></div>`;
    modal.showModal ? modal.showModal() : modal.setAttribute('open', '');
  });
  $('#closeModal').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  const step = dir => { const w = track.querySelector('.card').offsetWidth + 22; track.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' }); };
  $$('.arr').forEach(b => b.addEventListener('click', () => step(+b.dataset.dir)));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });

  /* ---------- Skills (from resume) ---------- */
  const skills = {
    'Hardware': ['Circuit design', 'Breadboarding', 'System assembly', 'Component identification', 'Hardware troubleshooting'],
    'Digital logic': ['Logic gates', 'Digital circuit design', 'IC application', 'Logic testing'],
    'Embedded': ['Arduino', 'Sensor integration', 'Microcontroller programming', 'Basic control systems'],
    'Software': ['C++', 'PHP', 'MySQL', 'Arduino IDE', 'Database management'],
    'Control': ['PID control', 'Sensor feedback', 'Servo motor control'],
    'Circuit analysis': ['Analog electronics', 'Transistor switching', 'Signal amplification', 'Circuit testing'],
    'Soft skills': ['Problem-solving', 'Teamwork', 'Communication', 'Adaptability', 'Time management']
  };
  const cats = ['All', ...Object.keys(skills)];
  const filters = $('#filters'), chips = $('#skillChips');
  filters.innerHTML = cats.map((c, i) => `<button role="tab" aria-selected="${i === 0}" data-c="${c}">${c}</button>`).join('');
  const showSkills = c => {
    const list = c === 'All' ? Object.values(skills).flat() : skills[c];
    chips.innerHTML = list.map((s, i) => `<span class="pop" style="animation-delay:${i * 25}ms">${s}</span>`).join('');
  };
  filters.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', filters).forEach(x => x.setAttribute('aria-selected', x === b));
    showSkills(b.dataset.c);
  });
  showSkills('All');

  /* ---------- Typed role ---------- */
  const words = ['Hardware & Electronics', 'Embedded Systems', 'Digital Logic Design', 'PID Control Systems', 'C++ · PHP · MySQL'];
  const typed = $('#typed');
  if (!reduce) {
    let w = 0, n = words[0].length, del = true;
    const tick = () => {
      const word = words[w];
      n += del ? -1 : 1;
      typed.textContent = word.slice(0, n);
      let wait = del ? 35 : 70;
      if (!del && n === word.length) { del = true; wait = 1800; }
      else if (del && n === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 2200);
  }

  /* ---------- Reveal + counters ---------- */
  const count = el => {
    const end = +el.dataset.count, t0 = performance.now(), d = 1200;
    const f = t => { const k = Math.min(1, (t - t0) / d); el.textContent = Math.round(end * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); };
    reduce ? (el.textContent = end) : requestAnimationFrame(f);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).forEach(count);
    io.unobserve(e.target);
  }), { threshold: .15 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Nav: solid on scroll, progress, active link, mobile menu ---------- */
  const nav = $('.nav'), bar = $('.progress'), links = $('#links'), burger = $('#burger');
  const onScroll = () => {
    nav.classList.toggle('solid', scrollY > 30);
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$('a', links).forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['projects', 'skills', 'process', 'involvement', 'contact'].forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

  /* ---------- Cursor glow + hero parallax ---------- */
  const glow = $('.glow'), hero = $('.hero');
  if (matchMedia('(hover: hover)').matches && !reduce) {
    let x = innerWidth / 2, y = innerHeight / 2, gx = x, gy = y;
    addEventListener('mousemove', e => {
      x = e.clientX; y = e.clientY; glow.classList.add('on');
      glow.classList.toggle('big', !!e.target.closest('a, button, .card, select, label'));
    });
    document.addEventListener('mouseleave', () => glow.classList.remove('on'));
    const loop = () => { gx += (x - gx) * .18; gy += (y - gy) * .18; glow.style.transform = `translate(${gx}px, ${gy}px)`; requestAnimationFrame(loop); };
    loop();
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
  }

  /* ---------- Copy email ---------- */
  $$('.copy').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
    catch { b.textContent = 'Select & copy'; }
    setTimeout(() => (b.textContent = 'Copy'), 1800);
  }));

  /* ---------- Contact form (FormSubmit, no backend needed) ---------- */
  const TO = 'dominiclebrillo@gmail.com';
  const form = $('#contactForm'), status = $('#status'), send = $('.send', form);
  const say = (m, cls) => { status.className = 'status ' + (cls || ''); status.textContent = m; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    if (f._honey) return;
    let ok = true;
    [['f-name', f.name.trim()], ['f-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)], ['f-msg', f.message.trim()]].forEach(([id, v]) => {
      const el = document.getElementById(id); el.classList.toggle('bad', !v); if (!v) ok = false;
    });
    if (!ok) return say('Please add your name, a valid email and a message.', 'err');
    send.disabled = true; say('Sending…');
    try {
      const res = await fetch('https://formsubmit.co/ajax/' + TO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: f.name, email: f.email, company: f.company || '-', opportunity: f.type, message: f.message,
          _subject: `Portfolio inquiry: ${f.type} from ${f.name}`, _replyto: f.email, _template: 'table', _captcha: 'false'
        })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && String(data.success) === 'true') { form.reset(); say('Thanks! Your message was sent. I\'ll get back to you soon.', 'ok'); }
      else throw new Error(data.message || 'Send failed');
    } catch {
      say(`Sorry, the message couldn't be sent from here. Please email me at ${TO}.`, 'err');
    } finally { send.disabled = false; }
  });

  $('#yr').textContent = new Date().getFullYear();
}
