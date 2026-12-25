// Cop Panic's page: everything that moves. Nothing here is needed to read the page.
{
  document.documentElement.classList.add('js');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];

  // A section moves only while it is on screen (.run); the first time, its things arrive (.in).
  const watch = new IntersectionObserver(es => es.forEach(x => {
    x.target.classList.toggle('run', x.isIntersecting);
    if (x.isIntersecting) x.target.classList.add('in');
  }), { threshold: 0.12 });
  $$('header, .chase, main > section').forEach(el => {
    if (!still && el.getBoundingClientRect().top > innerHeight) el.classList.add('wait');
    watch.observe(el);
  });

  // The clips play while they are on screen; with reduced motion they wait for a tap.
  const seen = new IntersectionObserver(es => es.forEach(x => x.isIntersecting ? x.target.play().catch(() => {}) : x.target.pause()), { threshold: 0.35 });
  $$('.clips video').forEach(v => { if (still) v.controls = true; else seen.observe(v); });

  // Paint bursting out: blobs of one colour flying off, over el.
  const burst = (el, colour, n = 12) => {
    if (still) return;
    for (let i = 0; i < n; i++) {
      const b = document.createElement('i'), a = Math.PI * 2 * i / n + Math.random() * 0.5, d = 60 + Math.random() * 70, size = 34 + Math.random() * 46;
      b.className = 'blob';
      b.style.cssText = `background:${colour};width:${size}px;height:${size}px`;
      el.append(b);
      b.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d * 0.7}px)) scale(1)`, opacity: 1, offset: 0.45 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.25}px),calc(-50% + ${Math.sin(a) * d * 0.8 - 24}px)) scale(.1)`, opacity: 0.9 }], { duration: 750 + Math.random() * 250, easing: 'cubic-bezier(.15,.7,.3,1)' }).onfinish = () => b.remove();
    }
  };
  const swap = (img, n) => new Promise(done => { const src = img.src.replace(/_\d\.webp/, `_${n}.webp`), next = new Image(); next.onload = next.onerror = () => { img.src = src; done(); }; next.src = src; });

  // The garage: tap a car, it hops and comes down in its next paint.
  $$('.cars button').forEach(b => {
    const dots = $$('.dots i', b), img = $('img', b); let n = 0;
    dots[0].className = 'on';
    b.addEventListener('click', async () => {
      n = (n + 1) % dots.length;
      dots.forEach((d, i) => d.classList.toggle('on', i === n));
      if (!still) img.animate([{ transform: 'none' }, { transform: 'translateY(-22px) rotate(-5deg)', offset: 0.4 }, { transform: 'translateY(0) scale(1.06,.92)', offset: 0.75 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
      await swap(img, n);
      burst(b, dots[n].style.background, 9);
    });
  });

  // The spray can: chased at three stars, through the can, two stars less, and the cops give up. Over and over.
  const road = $('.spray .road'), car = $('.car', road), body = $('img', car), can = $('.can', road), stars = $$('.st i', road);
  const paints = $$('.cars [data-car=souiri] .dots i').map(d => d.style.background), wait = ms => new Promise(r => setTimeout(r, ms));
  let paint = 0, busy = false, timer = 0;
  const show = n => stars.forEach((s, i) => s.classList.toggle('on', i < n));
  const go = async () => {
    if (busy) return;
    clearTimeout(timer); busy = true;
    show(3); road.classList.remove('free');
    if (!still) {
      const from = road.clientWidth - can.offsetLeft, to = car.offsetLeft + car.offsetWidth * 0.62 - can.offsetLeft - can.offsetWidth / 2;
      await can.animate([{ transform: `translateX(${from}px)`, opacity: 1 }, { transform: `translateX(${to}px)`, opacity: 1 }], { duration: 1500, easing: 'linear' }).finished;
    }
    paint = (paint + 1) % paints.length;
    burst(car, paints[paint], 16);
    await swap(body, paint);
    road.classList.add('free');
    await wait(350); show(2); await wait(380); show(1);
    await wait(2600); road.classList.remove('free');
    await wait(900); show(2); await wait(900); show(3);
    busy = false;
    if (!still) timer = setTimeout(tick, 1600);
  };
  let near = false; new IntersectionObserver(es => near = es.at(-1).isIntersecting, { threshold: 0.6 }).observe(road);
  const tick = () => near && !document.hidden ? go() : timer = setTimeout(tick, 700);
  $('.spray .btn').addEventListener('click', go);
  if (!still) timer = setTimeout(tick, 900);
}
