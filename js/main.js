{
  const head = document.querySelector('.head');
  const onScroll = () => head && head.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Schließen' : 'Menü';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); btn.textContent = 'Menü';
    }));
  }

  // projects dropdown
  const drop = document.querySelector('.drop');
  if (drop) {
    const b = drop.querySelector('button');
    b.addEventListener('click', e => {
      e.stopPropagation();
      const on = drop.classList.toggle('on');
      b.setAttribute('aria-expanded', on);
    });
    document.addEventListener('click', e => { if (!drop.contains(e.target)) { drop.classList.remove('on'); b.setAttribute('aria-expanded', false); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { drop.classList.remove('on'); b.setAttribute('aria-expanded', false); } });
  }

  // images rise in once
  const items = document.querySelectorAll('.rise');
  if ('IntersectionObserver' in window) {
    const riseObs = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); riseObs.unobserve(en.target); }
    }), { rootMargin: '0px 0px -6% 0px' });
    items.forEach(el => riseObs.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  // lightbox
  const links = [...document.querySelectorAll('a.zoom')];
  if (links.length) {
    const lb = document.createElement('div');
    lb.className = 'lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Bildansicht');
    lb.innerHTML = '<span class="ct"></span><img alt=""><p class="cap"></p>' +
      '<button class="x" aria-label="Schließen">Schließen ✕</button>' +
      '<button class="pv" aria-label="Vorheriges Bild">‹</button>' +
      '<button class="nx" aria-label="Nächstes Bild">›</button>';
    document.body.appendChild(lb);
    const img = lb.querySelector('img'), cap = lb.querySelector('.cap'), ct = lb.querySelector('.ct');
    let i = 0, last = null;
    const show = n => {
      i = (n + links.length) % links.length;
      const a = links[i], fig = a.closest('figure'), fc = fig && fig.querySelector('figcaption');
      img.src = a.getAttribute('href');
      img.alt = a.querySelector('img').alt;
      cap.textContent = fc ? fc.textContent : '';
      ct.textContent = (i + 1) + ' / ' + links.length;
    };
    const open = n => { last = document.activeElement; show(n); lb.classList.add('on'); document.body.style.overflow = 'hidden'; lb.querySelector('.x').focus(); };
    const close = () => { lb.classList.remove('on'); document.body.style.overflow = ''; img.removeAttribute('src'); if (last) last.focus(); };
    links.forEach((a, n) => a.addEventListener('click', e => { e.preventDefault(); open(n); }));
    lb.querySelector('.x').addEventListener('click', close);
    lb.querySelector('.pv').addEventListener('click', () => show(i - 1));
    lb.querySelector('.nx').addEventListener('click', () => show(i + 1));
    lb.addEventListener('click', e => { if (e.target === lb || e.target === img.parentNode) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
    let sx = null;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }
}
