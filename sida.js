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
  const kalla = v => v.modell ? 'modeller/' + v.modell : v.film ? 'filmer/' + v.film : 'bilder/' + v.bild;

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

  // 3D-visaren (model-viewer, Apache 2.0) hämtas först när någon öppnar en modell.
  let visarkod;
  const hamtaVisare = () => visarkod ??= new Promise((klar, fel) => {
    document.head.append(el('script', {
      type: 'module', crossOrigin: 'anonymous', onload: klar,
      onerror: () => { visarkod = null; fel(); },
      integrity: 'sha384-T4vc5AP9W2o3EVVQC6Is5mbKqFE2eysxg1XHwaZLquK0SjtY+4cLHoN3j1mK/MmB',
      src: 'https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js',
    }));
  });
  function modellvy(v, titel) {
    const plats = el('div', { className: 'scen' }, el('p', { textContent: 'Laddar 3D-modellen …' }));
    const fel = () => plats.replaceChildren(el('p', { textContent: location.protocol === 'file:'
      ? '3D-modeller kan bara visas på den publicerade sidan, inte när index.html öppnas direkt från datorn.'
      : `3D-modellen kunde inte visas. Kontrollera internetanslutningen och att filen ${kalla(v)} finns.` }));
    hamtaVisare().then(() => {
      const vy = document.createElement('model-viewer');
      const val = { src: kalla(v), alt: titel, 'camera-controls': '', 'touch-action': 'none', 'shadow-intensity': '1',
        'camera-orbit': v.vinkel || '35deg 70deg auto', exposure: v.ljus ?? 1, 'interaction-prompt': 'none' };
      if (!lugnt.matches) val['auto-rotate'] = '';
      for (const [namn, varde] of Object.entries(val)) vy.setAttribute(namn, varde);
      vy.addEventListener('load', () => plats.querySelector('p')?.remove());
      vy.addEventListener('error', fel);
      plats.append(vy);
    }).catch(fel);
    return plats;
  }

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
    } else if (v.modell && !v.omslag) {
      box.append(el('span', { className: 'saknas', textContent: 'Öppna för att se modellen i 3D' }));
    } else {
      const bild = el('img', { alt: '' });
      bild.onload = () => form(bild.naturalWidth, bild.naturalHeight);
      const fil = v.modell ? 'bilder/' + v.omslag : kalla(v);
      bild.onerror = saknas(fil);
      bild.src = fil;
      box.append(bild);
    }
    if ((v.film || v.youtube) && !box.querySelector('.saknas')) box.append(el('span', { className: 'spela', textContent: 'Film' }));
    if (v.modell) box.append(el('span', { className: 'spela', textContent: '3D' }));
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
      : v.modell ? modellvy(v, titel)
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
  visare.onclose = () => { if (!visare.open) media.replaceChildren(); };   // stoppar filmen
  visare.onkeydown = e => {
    if (e.target.closest('video, model-viewer')) return;   // pilarna spolar i filmen eller vrider modellen
    if (e.key === 'ArrowLeft') visa(nu - 1);
    if (e.key === 'ArrowRight') visa(nu + 1);
  };

  function topp() {
    const t = data.toppbild, text = [
      el('h1', { textContent: data.namn || 'Portfolio' }),
      data.roll ? el('p', { className: 'roll', textContent: data.roll }) : '',
      data.presentation ? el('p', { textContent: data.presentation }) : ''];
    if (!t?.material || !t?.wireframe) return el('div', { className: 'intro' }, ...text);
    const nr = t.modell ? verk.findIndex(v => v.modell === t.modell) : -1;
    const reglage = el('input', { type: 'range', min: 0, max: 100, step: 'any' });
    reglage.setAttribute('aria-label', 'Jämför wireframe och färdigt material');
    const ram = el('section', { className: 'topp' },
      el('img', { src: 'bilder/' + t.material, alt: 'Modellen med färdigt material' }),
      el('img', { src: 'bilder/' + t.wireframe, alt: 'Samma modell som wireframe', className: 'wire' }),
      reglage,
      el('div', { className: 'linje' }, el('span', { textContent: 'Wireframe' }), el('span', { textContent: 'Material' })),
      el('div', { className: 'topptext' }, ...text,
        nr >= 0 ? el('button', { type: 'button', className: 'kor', textContent: 'Öppna modellen i 3D', onclick: () => visa(nr) }) : ''));
    requestAnimationFrame(() => { reglage.value = getComputedStyle(ram).getPropertyValue('--v') * 100; });
    reglage.oninput = () => { ram.style.animation = 'none'; ram.style.setProperty('--v', reglage.value / 100); };
    return ram;
  }

  const portfolio = () => [
    topp(), el('h2', { className: 'sektion', textContent: 'Verk' }),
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
      ram.focus({ preventScroll: true });
      plats.scrollIntoView({ block: 'nearest' });      // så att hela testet syns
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
    !data.skills?.length ? el('p', { className: 'tomt', textContent: 'Färdigheter läggs till snart.' }) :
    el('dl', { className: 'skills' }, ...data.skills.map(g => el('div', {},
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
    $('sidfot').hidden = !$('sidfot').children.length;
    addEventListener('hashchange', byt);
    byt(true);
  }
}
