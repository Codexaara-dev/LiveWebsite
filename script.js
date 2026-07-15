// Codexaara — interactions
document.getElementById('year').textContent = new Date().getFullYear();

// Nav scroll state
const nav = document.getElementById('nav');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
  if (window.scrollY > 500) toTop.classList.add('show'); else toTop.classList.remove('show');
});

// Mobile nav toggle
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Counter animation
const counters = document.querySelectorAll('.num');
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const dur = 1600; const start = performance.now();
    const step = (t) => {
      const p = Math.min((t - start) / dur, 1);
      const val = Math.floor(target * (0.2 + 0.8 * p * (2 - p)));
      el.textContent = val.toLocaleString();
      if (p < 1) requestAnimationFrame(step); else el.textContent = target.toLocaleString();
    };
    requestAnimationFrame(step);
    cio.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => cio.observe(c));

/* ===== GSAP Parallax SVG scroll ===== */
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  const stTrigger = { trigger: '.parallax-wrapper', start: 'top top', end: 'bottom bottom', scrub: 1 };

  // Camera pan on sky + sun rising / dimming
  gsap.to('#pSun',       { attr:{ cy: 300 }, scale:1.05, transformOrigin:'50% 50%', scrollTrigger: stTrigger });
  gsap.to('#pStars',     { y: -60, opacity: 1, scrollTrigger: stTrigger });
  gsap.to('#pRidgeBack', { y: -40, scrollTrigger: stTrigger });
  gsap.to('#pRidgeFront',{ y: 60,  scrollTrigger: stTrigger });
  gsap.to('#pGrid',      { y: 120, opacity: .9, scrollTrigger: stTrigger });
  gsap.to('#pCode1',     { x: -140, y: -80, opacity: 0, scrollTrigger: stTrigger });
  gsap.to('#pCode2',     { x: 140,  y: -100, opacity: 0, scrollTrigger: stTrigger });

  // Title fades out, logo fades in
  gsap.to('#pTitle', {
    opacity: 0, y: -80,
    scrollTrigger: { trigger: '.parallax-wrapper', start: 'top top', end: '40% bottom', scrub: 1 }
  });
  gsap.fromTo('#pLogo',
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0,
      scrollTrigger: { trigger: '.parallax-wrapper', start: '30% top', end: '70% bottom', scrub: 1 } });
  gsap.to('#pLogo', {
    opacity: 0, y: -60,
    scrollTrigger: { trigger: '.parallax-wrapper', start: '75% top', end: 'bottom bottom', scrub: 1 }
  });

  // Scroll cue fade
  gsap.to('#pScrollCue', {
    opacity: 0,
    scrollTrigger: { trigger: '.parallax-wrapper', start: 'top top', end: '20% bottom', scrub: 1 }
  });
}

/* ===== Tech Bubbles ===== */
const techs = [
  { n:'React',      i:'react/react-original.svg' },
  { n:'Tailwind',   i:'tailwindcss/tailwindcss-original.svg' },
  { n:'HTML5',      i:'html5/html5-original.svg' },
  { n:'PHP',        i:'php/php-original.svg' },
  { n:'Next.js',    i:'nextjs/nextjs-original.svg' },
  { n:'Kubernetes', i:'kubernetes/kubernetes-plain.svg' },
  { n:'CSS3',       i:'css3/css3-original.svg' },
  { n:'Figma',      i:'figma/figma-original.svg' },
  { n:'TensorFlow', i:'tensorflow/tensorflow-original.svg' },
  { n:'Node.js',    i:'nodejs/nodejs-original.svg' },
  { n:'Express.js', i:'express/express-original.svg' },
  { n:'Django',     i:'django/django-plain.svg' },
  { n:'JavaScript', i:'javascript/javascript-original.svg' },
  { n:'MongoDB',    i:'mongodb/mongodb-original.svg' },
  { n:'TypeScript', i:'typescript/typescript-original.svg' },
  { n:'Python',     i:'python/python-original.svg' },
  { n:'PostgreSQL', i:'postgresql/postgresql-original.svg' },
  { n:'AWS',        i:'amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { n:'Docker',     i:'docker/docker-original.svg' },
];

(function initBubbles(){
  const wrap = document.getElementById('bubbles');
  if (!wrap) return;

  const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
  const bubbles = [];
  const rect = () => wrap.getBoundingClientRect();

  // Layout: random-ish grid inside container, no overlap
  const layout = () => {
    wrap.innerHTML = '';
    bubbles.length = 0;
    const R = rect();
    const W = R.width, H = R.height;
    const placed = [];
    const isMobile = W < 640;
    techs.forEach((t, idx) => {
      const size = isMobile
        ? 62 + Math.random()*22
        : 78 + Math.random()*38;
      let x, y, tries = 0, ok = false;
      while (tries++ < 200 && !ok) {
        x = Math.random() * (W - size);
        y = Math.random() * (H - size);
        ok = placed.every(p => Math.hypot((p.x+p.s/2)-(x+size/2),(p.y+p.s/2)-(y+size/2)) > (p.s+size)/2 + 6);
      }
      placed.push({x,y,s:size});
      const el = document.createElement('div');
      el.className = 'bubble' + (size < 78 ? ' small' : '');
      el.style.width = el.style.height = size + 'px';
      el.style.left = x + 'px';
      el.style.top  = y + 'px';
      el.innerHTML = `<img src="${CDN+t.i}" alt="${t.n}" loading="lazy" onerror="this.style.display='none'"/><span>${t.n}</span>`;
      wrap.appendChild(el);
      bubbles.push({ el, x, y, s:size, ox:x, oy:y, vx:0, vy:0 });
    });
  };
  layout();
  window.addEventListener('resize', () => { clearTimeout(window.__bl); window.__bl = setTimeout(layout, 200); });

  // Mouse / touch repel + spring back
  let mx = -9999, my = -9999;
  const setPointer = (clientX, clientY) => {
    const R = rect();
    mx = clientX - R.left;
    my = clientY - R.top;
  };
  wrap.addEventListener('mousemove', (e)=>setPointer(e.clientX, e.clientY));
  wrap.addEventListener('mouseleave', ()=>{ mx = my = -9999; });
  wrap.addEventListener('touchmove', (e)=>{ const t=e.touches[0]; setPointer(t.clientX,t.clientY); }, {passive:true});
  wrap.addEventListener('touchend', ()=>{ mx = my = -9999; });

  const tick = () => {
    const R = rect();
    for (const b of bubbles){
      const cx = b.x + b.s/2, cy = b.y + b.s/2;
      const dx = cx - mx,   dy = cy - my;
      const dist = Math.hypot(dx, dy);
      const radius = 130;
      if (dist < radius && dist > 0.1){
        const f = (radius - dist) / radius * 8;
        b.vx += (dx / dist) * f;
        b.vy += (dy / dist) * f;
      }
      // spring toward origin
      b.vx += (b.ox - b.x) * 0.03;
      b.vy += (b.oy - b.y) * 0.03;
      b.vx *= 0.82; b.vy *= 0.82;
      b.x += b.vx; b.y += b.vy;
      // clamp
      b.x = Math.max(0, Math.min(R.width  - b.s, b.x));
      b.y = Math.max(0, Math.min(R.height - b.s, b.y));
      b.el.style.transform = `translate(${b.x - b.ox}px, ${b.y - b.oy}px)`;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

/* ===== Contact form ===== */
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const setErr = (name, msg) => {
  const el = form.querySelector(`[data-for="${name}"]`);
  if (el) el.textContent = msg || '';
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  status.textContent = ''; status.className = 'form-status';
  ['name','email','message'].forEach(k => setErr(k, ''));

  const data = Object.fromEntries(new FormData(form).entries());
  let ok = true;
  if (!data.name || data.name.trim().length < 2) { setErr('name', 'Name must be at least 2 characters'); ok = false; }
  if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) { setErr('email', 'Enter a valid email address'); ok = false; }
  if (!data.message || data.message.trim().length < 10) { setErr('message', 'Message must be at least 10 characters'); ok = false; }
  if (!ok) { status.textContent = 'Please fix the highlighted fields.'; status.classList.add('err'); return; }

  const subject = `[Codexaara] ${data.topic} enquiry from ${data.name}`;
  const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || '-'}\nTopic: ${data.topic}\n\n${data.message}`;
  window.location.href = `mailto:codexaara.staff@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Opening your email app… If nothing happens, email us at codexaara.staff@gmail.com.";
  status.classList.add('ok');
  form.reset();
});
