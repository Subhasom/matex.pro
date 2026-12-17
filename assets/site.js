(() => {
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];

  for (const el of $$('[data-chars]')) {
    const hero = el.dataset.chars === 'mount';
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    let n = 0;
    const cut = node => {
      const out = document.createDocumentFragment();
      for (const part of node.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { out.append(' '); continue; }
        const w = document.createElement('span'); w.className = 'wd';
        for (const ch of part) { const c = document.createElement('span'); c.className = 'cr'; c.style.setProperty('--n', n++); c.textContent = ch; w.append(c); }
        out.append(w);
      }
      node.replaceWith(out);
    };
    const walk = node => { for (const k of [...node.childNodes]) k.nodeType === 3 ? cut(k) : k.nodeType === 1 && walk(k); };
    walk(el);
    for (const k of el.children) k.setAttribute('aria-hidden', 'true');
    el.style.setProperty('--cs', hero ? '.02s' : '.01s'); el.style.setProperty('--ct', hero ? '.5s' : '.4s');
    el.classList.add('cut');
    el._end = n * (hero ? 20 : 10) + 700;
  }
  const play = el => { if (el.hasAttribute('data-chars')) { el.classList.add('go'); setTimeout(() => el.classList.add('done'), el._end); } else el.classList.add('in'); };
  const items = $$('[data-chars],[data-in]');
  if (still || !('IntersectionObserver' in window)) items.forEach(play);
  else {
    const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); play(e.target); } }, {threshold: .3});
    for (const el of items) {
      if (el.dataset.chars === 'mount' || el.dataset.in === 'mount') requestAnimationFrame(() => requestAnimationFrame(() => play(el)));
      else io.observe(el);
    }
  }

  const phone = $('.hero .phone [data-lean]'), glow = $('.hero .glow[data-shrink]'), stage = $('.hero .stage');
  const cta = $('.cta .box'), three = $$('.phones .phone');
  const cur = {hero: 0, cta: 0}, want = {hero: 0, cta: 0};
  const aim = () => {
    if (stage) want.hero = Math.min(1, Math.max(0, scrollY / (stage.offsetHeight * .72)));
    if (cta) { const r = cta.getBoundingClientRect(); want.cta = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * .1))); }
    if (!raf) raf = requestAnimationFrame(step);
  };
  let raf = 0;
  function step() {
    raf = 0; let more = false;
    for (const k in cur) { const d = want[k] - cur[k]; cur[k] += Math.abs(d) < .0005 ? d : d * .16; if (cur[k] !== want[k]) more = true; }
    if (phone) phone.style.transform = `perspective(1157px) scale(${1 + .3 * cur.hero}) rotateX(${20 * cur.hero}deg)`;
    if (glow) glow.style.transform = `scale(${1 - .2 * cur.hero})`;
    three.forEach((el, i) => { el.style.transform = `translateY(${(i === 1 ? 70 * (1 - cur.cta) : 220 - 260 * cur.cta).toFixed(1)}px)`; });
    if (more) raf = requestAnimationFrame(step);
  }
  if (!still) { addEventListener('scroll', aim, {passive: true}); addEventListener('resize', aim); aim(); }

  const track = $('.track');
  if (track) {
    const n = track.children.length, [prev, next] = $$('.toggle button'); let i = 0;
    const set = k => { i = Math.min(n - 1, Math.max(0, k)); track.style.setProperty('--i', i); prev.disabled = i === 0; next.disabled = i === n - 1; [...track.children].forEach((c, j) => c.inert = j !== i); };
    prev.onclick = () => set(i - 1); next.onclick = () => set(i + 1); set(0);
    let x0 = null;
    track.addEventListener('pointerdown', e => { x0 = e.clientX; });
    addEventListener('pointerup', e => { if (x0 == null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 50) set(i + (d < 0 ? 1 : -1)); });
    addEventListener('pointercancel', () => { x0 = null; });
  }

  const tabs = $$('.tab'), shots = $$('.hiw .scr img');
  tabs.forEach((t, k) => t.addEventListener('click', () => {
    tabs.forEach((o, j) => o.setAttribute('aria-selected', j === k));
    shots.forEach((s, j) => s.classList.toggle('on', j === k));
  }));

  $$('.item>button').forEach(b => b.addEventListener('click', () => {
    const it = b.parentElement, open = !it.classList.contains('open');
    $$('.item').forEach(o => { const on = o === it && open; o.classList.toggle('open', on); $('button', o).setAttribute('aria-expanded', on); });
  }));

  const early = $('#early');
  if (early) {
    const shut = () => early.close();
    $$('[data-early]').forEach(b => b.addEventListener('click', () => {
      if (root.classList.contains('menu')) $('.menu-btn').click();
      early.showModal();
    }));
    $('[data-close]', early).addEventListener('click', shut);
    early.addEventListener('click', e => { if (e.target === early) shut(); });
  }

  const nav = $('.nav'), mb = $('.menu-btn');
  const stuck = () => nav.classList.toggle('stuck', scrollY > 30);
  addEventListener('scroll', stuck, {passive: true}); stuck();
  mb.addEventListener('click', () => { const on = root.classList.toggle('menu'); mb.textContent = on ? 'Close' : 'Menu'; mb.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; });
  $$('.sheet a').forEach(a => a.addEventListener('click', () => { root.classList.remove('menu'); mb.textContent = 'Menu'; document.body.style.overflow = ''; }));
})();

(() => {
  const ID = 'G-HCZH89RTYM';
  if (!ID) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID, {allow_google_signals: false, allow_ad_personalization_signals: false});
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
})();
