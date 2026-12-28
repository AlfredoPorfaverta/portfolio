/* Motorn bakom sidan. Du behöver normalt inte ändra här, bara i innehall.js. */
{
  const $ = id => document.getElementById(id);
  const main = $('innehall'), visare = $('visare'), media = $('visare-media');

  // Skapar ett element. Text läggs alltid in som text, aldrig som HTML.
  const el = (tagg, egenskaper = {}, ...barn) => {
    const e = Object.assign(document.createElement(tagg), egenskaper);
    e.append(...barn.filter(b => b != null && b !== ''));
    return e;
  };

  const data = typeof INNEHALL === 'undefined' ? null : INNEHALL;
  const verk = data?.verk ?? [], tester = data?.tester ?? [], sidor = data?.sidor ?? [];

  /* ---------- Portfolio ---------- */
  const youtubeId = s => (String(s).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || String(s).match(/^([\w-]{11})$/) || [])[1];
  const kalla = v => v.film ? 'filmer/' + v.film : 'bilder/' + v.bild;

  // Filmer med loopa: true spelas i galleriet, men bara när de syns på skärmen.
  const lugnt = matchMedia('(prefers-reduced-motion: reduce)');
  const synliga = new IntersectionObserver(lista => {
    for (const { target, isIntersecting } of lista) {
      if (isIntersecting && !lugnt.matches) target.play().catch(() => {});
      else target.pause();
    }
  }, { threshold: 0.25 });
  // Webbläsaren kan pausa filmen när fliken är dold. Starta den igen när sidan syns.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    for (const f of main.querySelectorAll('video')) if (f.loop) { synliga.unobserve(f); synliga.observe(f); }
  });

  function ruta(v, i) {
    const box = el('span', { className: 'ruta' });
    const li = el('li');
    const form = (b, h) => { if (b && h) li.style.setProperty('--ar', (b / h).toFixed(4)); };
    const saknas = fil => () => {
      box.replaceChildren(el('span', { className: 'saknas', textContent: `Hittar inte ${fil}. Kontrollera filnamnet, även stora och små bokstäver.` }));
    };
    if (v.youtube) {
      const id = youtubeId(v.youtube);
      if (id) box.append(el('img', { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: '', loading: 'lazy' }));
      else saknas('YouTube-filmen ' + v.youtube)();
    } else if (v.film) {
      const film = el('video', { muted: true, playsInline: true, preload: 'metadata' });
      film.onloadedmetadata = () => form(film.videoWidth, film.videoHeight);
      film.onerror = saknas(kalla(v));
      film.src = kalla(v) + '#t=' + (v.omslag ?? 0.1);   // visar en ruta ur filmen som omslag
      if (v.loopa) { film.loop = true; synliga.observe(film); }
      box.append(film);
    } else {
      const bild = el('img', { alt: '' });
      bild.onload = () => form(bild.naturalWidth, bild.naturalHeight);
      bild.onerror = saknas(kalla(v));
      bild.src = kalla(v);
      box.append(bild);
    }
    if ((v.film || v.youtube) && !box.querySelector('.saknas')) box.append(el('span', { className: 'spela', textContent: 'Film' }));
    li.append(el('button', { type: 'button', onclick: () => visa(i) }, box,
      el('strong', { textContent: v.titel || 'Utan titel' }), v.info ? el('small', { textContent: v.info }) : ''));
    return li;
  }

  let nu = 0;
  function visa(i) {
    nu = (i + verk.length) % verk.length;
    const v = verk[nu], titel = v.titel || 'Utan titel';
    media.replaceChildren(
      v.youtube ? el('iframe', { src: `https://www.youtube-nocookie.com/embed/${youtubeId(v.youtube)}`, title: titel, allow: 'fullscreen; encrypted-media; picture-in-picture', referrerPolicy: 'strict-origin-when-cross-origin' })
      : v.film ? el('video', { src: kalla(v), controls: true, autoplay: true, loop: !!v.loopa, playsInline: true })
      : el('img', { src: kalla(v), alt: titel }));
    $('visare-titel').textContent = titel;
    $('visare-info').textContent = v.info || '';
    $('forra').hidden = $('nasta').hidden = verk.length < 2;
    if (!visare.open) visare.showModal();
  }
  $('forra').onclick = () => visa(nu - 1);
  $('nasta').onclick = () => visa(nu + 1);
  $('stang').onclick = () => visare.close();
  visare.onclose = () => media.replaceChildren();      // stoppar filmen
  visare.onkeydown = e => {
    if (e.target.tagName === 'VIDEO') return;          // pilarna spolar i filmen
    if (e.key === 'ArrowLeft') visa(nu - 1);
    if (e.key === 'ArrowRight') visa(nu + 1);
  };

  const portfolio = () => [
    el('div', { className: 'intro' }, el('h1', { textContent: data.namn || 'Portfolio' }), el('p', { textContent: data.presentation || '' })),
    verk.length ? el('ul', { className: 'galleri' }, ...verk.map(ruta)) : el('p', { textContent: 'Här kommer bilder och filmer.' })];

  /* ---------- Tester ---------- */
  function test(t) {
    const adress = `tester/${t.mapp}/index.html`;
    const plats = el('div', { className: 'korning', hidden: true });
    const knapp = el('button', { type: 'button', className: 'kor', textContent: 'Kör testet' });
    knapp.setAttribute('aria-expanded', 'false');
    const stang = () => { plats.replaceChildren(); plats.hidden = true; knapp.textContent = 'Kör testet'; knapp.setAttribute('aria-expanded', 'false'); };
    knapp.onclick = () => {
      if (!plats.hidden) return stang();
      const ram = el('iframe', { src: adress, title: t.titel || t.mapp, allow: 'fullscreen; gamepad; autoplay' });
      const helskarm = el('button', { type: 'button', textContent: 'Helskärm', onclick: () => ram.requestFullscreen() });
      helskarm.hidden = !ram.requestFullscreen;        // saknas på iPhone
      plats.replaceChildren(ram, el('div', { className: 'knappar' },
        el('button', { type: 'button', textContent: 'Starta om', onclick: () => { ram.src = adress; } }),
        helskarm, el('a', { href: adress, target: '_blank', rel: 'noopener', textContent: 'Öppna i ny flik' })));
      plats.hidden = false; knapp.textContent = 'Stoppa'; knapp.setAttribute('aria-expanded', 'true');
      ram.focus();
    };
    return el('li', {}, el('div', { className: 'testrad' },
      el('div', {}, el('h2', { textContent: t.titel || t.mapp }), t.info ? el('p', { textContent: t.info }) : ''), knapp), plats);
  }
  const testsida = () => [
    el('div', { className: 'intro' }, el('h1', { textContent: 'Tester' }), el('p', { textContent: 'Små program och experiment som körs direkt i webbläsaren.' })),
    tester.length ? el('ul', { className: 'testlista' }, ...tester.map(test)) : el('p', { textContent: 'Inga tester upplagda än.' })];

  /* ---------- Skills ---------- */
  const skills = () => [
    el('div', { className: 'intro' }, el('h1', { textContent: 'Skills' })),
    el('dl', { className: 'skills' }, ...(data.skills ?? []).map(g => el('div', {},
      el('dt', { textContent: g.grupp }), el('dd', {}, el('ul', {}, ...(g.lista ?? []).map(s => el('li', { textContent: s })))))))];

  /* ---------- Meny och sidbyte ---------- */
  const allaSidor = { portfolio, tester: testsida, skills };
  for (const s of sidor) {
    allaSidor[s.id] = () => [el('div', { className: 'egen', innerHTML: s.html || '' })];
    $('meny').append(el('a', { href: '#' + s.id, textContent: s.meny || s.id }));
  }

  function byt(forsta) {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash === 'innehall') return;                   // länken "Hoppa till innehållet"
    const id = Object.hasOwn(allaSidor, hash) ? hash : 'portfolio';
    if (visare.open) visare.close();
    synliga.disconnect();
    main.replaceChildren(...allaSidor[id]());
    for (const a of $('meny').children) {
      if (a.getAttribute('href') === '#' + id) { a.setAttribute('aria-current', 'page'); document.title = `${a.textContent} – ${data.namn || 'Portfolio'}`; }
      else a.removeAttribute('aria-current');
    }
    scrollTo(0, 0);
    if (forsta !== true) main.focus({ preventScroll: true });
  }

  if (!data) {
    main.replaceChildren(el('p', { className: 'fel', textContent: 'Det är ett skrivfel i innehall.js, så sidan kan inte visas. Vanligast är ett kommatecken eller citattecken som saknas. Tryck F12 och öppna Konsol (Console) för att se vilken rad det gäller.' }));
  } else {
    $('namn').textContent = data.namn || 'Portfolio';
    $('sidfot').append(...(data.kontakt ?? []).map(k => k.adress ? el('a', { href: k.adress, textContent: k.text }) : el('span', { textContent: k.text })));
    addEventListener('hashchange', byt);
    byt(true);
  }
}
