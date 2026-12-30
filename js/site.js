// Comportamenti comuni a tutte le pagine
(function () {
  var testata = document.querySelector('.testata');

  // Testata: diventa piena quando si scorre la pagina. In home il logo grande nel cielo
  // si rimpicciolisce e vola fino a posizionarsi nella testata man mano che si scorre
  // (con prefers-reduced-motion si comporta come le altre pagine)
  if (testata && testata.classList.contains('testata--sopra')) {
    var cielo = document.querySelector('.apertura__cielo');
    var heroLogo = document.querySelector('.apertura__logo');
    var marchio = testata.querySelector('.marchio');
    var navLogoImg = testata.querySelector('.marchio__scuro');
    var riduciLogo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (testata.classList.contains('testata--cielo') && cielo && heroLogo && marchio && navLogoImg && !riduciLogo) {
      testata.classList.add('testata--volo');
      var volo = document.createElement('div');
      volo.className = 'logo-volo';
      volo.setAttribute('aria-hidden', 'true');
      heroLogo.querySelectorAll(':scope > svg').forEach(function (svg) {
        volo.appendChild(svg.cloneNode(true));
      });
      document.body.appendChild(volo);

      var startW = 0, startH = 0, startCx = 0, startCy = 0, endCx = 0, endCy = 0, endScale = 1, dist = 160;
      var inCodaLogo = false;

      var misura = function () {
        var r = heroLogo.getBoundingClientRect();
        var nr = navLogoImg.getBoundingClientRect();
        if (!r.width || !r.height || !nr.width || !nr.height) return;
        startW = r.width;
        startH = r.height;
        startCx = r.left + r.width / 2;
        startCy = r.top + window.scrollY + r.height / 2;
        endCx = nr.left + nr.width / 2;
        endCy = nr.top + nr.height / 2;
        endScale = nr.height / r.height;
        dist = Math.max(160, Math.round(cielo.offsetHeight - testata.offsetHeight * 0.8));
        volo.style.width = startW + 'px';
        volo.style.height = startH + 'px';
      };

      var aggiornaLogo = function () {
        if (!startW || !startH) misura();
        var raw = Math.min(1, Math.max(0, window.scrollY / dist));
        testata.classList.toggle('is-scrollata', raw >= 0.85);

        if (raw <= 0) {
          heroLogo.classList.remove('is-in-volo');
          volo.style.visibility = 'hidden';
          volo.style.opacity = '0';
          marchio.style.opacity = '0';
          marchio.style.visibility = 'hidden';
          marchio.style.pointerEvents = 'none';
          return;
        }

        heroLogo.classList.add('is-in-volo');

        if (raw >= 1) {
          volo.style.visibility = 'hidden';
          volo.style.opacity = '0';
          marchio.style.opacity = '1';
          marchio.style.visibility = 'visible';
          marchio.style.pointerEvents = '';
          return;
        }

        var t = raw * (1.35 - 0.35 * raw);
        var scale = Math.pow(endScale, t);
        var cx = startCx + (endCx - startCx) * t;
        var cy = startCy + (endCy - startCy) * t;
        var tx = cx - (startW * scale) / 2;
        var ty = cy - (startH * scale) / 2;
        volo.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')';

        volo.style.visibility = 'visible';
        volo.style.opacity = '1';
        marchio.style.opacity = '0';
        marchio.style.visibility = 'hidden';
        marchio.style.pointerEvents = 'none';
      };

      var suScrollLogo = function () {
        if (inCodaLogo) return;
        inCodaLogo = true;
        requestAnimationFrame(function () { inCodaLogo = false; aggiornaLogo(); });
      };

      var suResizeLogo = function () {
        misura();
        aggiornaLogo();
      };

      misura();
      aggiornaLogo();
      window.addEventListener('load', suResizeLogo);
      window.addEventListener('resize', suResizeLogo, { passive: true });
      window.addEventListener('orientationchange', suResizeLogo, { passive: true });
      window.addEventListener('scroll', suScrollLogo, { passive: true });
    } else {
      var aggiornaTestata = function () {
        testata.classList.toggle('is-scrollata', window.scrollY > 40);
      };
      aggiornaTestata();
      window.addEventListener('scroll', aggiornaTestata, { passive: true });
    }
  }

  // Menu su telefono
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (menuBtn && menu) {
    var chiudi = function () {
      menu.classList.remove('is-aperto');
      document.body.classList.remove('menu-aperto');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Apri il menu');
    };
    menuBtn.addEventListener('click', function () {
      var aperto = menu.classList.toggle('is-aperto');
      document.body.classList.toggle('menu-aperto', aperto);
      menuBtn.setAttribute('aria-expanded', String(aperto));
      menuBtn.setAttribute('aria-label', aperto ? 'Chiudi il menu' : 'Apri il menu');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) chiudi(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-aperto')) { chiudi(); menuBtn.focus(); } });
    window.matchMedia('(min-width: 901px)').addEventListener('change', chiudi);
  }

  // Video di apertura: si ferma se l'utente preferisce meno movimento, e ha un pulsante pausa
  var video = document.querySelector('.apertura video');
  var videoBtn = document.querySelector('.apertura__video-btn');
  if (video) {
    var ferma = function () {
      video.pause();
      if (videoBtn) { videoBtn.setAttribute('aria-pressed', 'true'); videoBtn.setAttribute('aria-label', 'Riproduci il video'); }
    };
    var avvia = function () {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
      if (videoBtn) { videoBtn.setAttribute('aria-pressed', 'false'); videoBtn.setAttribute('aria-label', 'Metti in pausa il video'); }
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) ferma(); else avvia();
    if (videoBtn) videoBtn.addEventListener('click', function () { video.paused ? avvia() : ferma(); });
  }

  // Modulo contatti: prepara una email già scritta (il sito non ha un server)
  var modulo = document.querySelector('[data-modulo-email]');
  if (modulo) {
    // Oggetto preselezionato: dalle altre pagine con ?oggetto=..., in questa con data-oggetto sul link
    var scegliOggetto = function (chiave) {
      var select = modulo.elements.oggetto;
      var esiste = Array.prototype.some.call(select.options, function (o) { return o.value === chiave; });
      if (esiste) select.value = chiave;
    };
    scegliOggetto(new URLSearchParams(window.location.search).get('oggetto'));
    document.addEventListener('click', function (e) {
      var link = e.target.closest('[data-oggetto]');
      if (link) scegliOggetto(link.dataset.oggetto);
    });

    var errore = function (campo, testo) {
      var box = document.getElementById(campo.id + '-errore');
      campo.setAttribute('aria-invalid', testo ? 'true' : 'false');
      if (box) box.textContent = testo || '';
    };
    modulo.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = modulo.elements.nome, email = modulo.elements.email, msg = modulo.elements.messaggio;
      var tel = modulo.elements.telefono, scelta = modulo.elements.oggetto.selectedOptions[0];
      var primo = null;
      errore(nome, nome.value.trim() ? '' : 'Scrivi il tuo nome.');
      if (!nome.value.trim()) primo = primo || nome;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      errore(email, emailOk ? '' : 'Serve un indirizzo email valido, per risponderti.');
      if (!emailOk) primo = primo || email;
      errore(msg, msg.value.trim() ? '' : 'Scrivi il messaggio.');
      if (!msg.value.trim()) primo = primo || msg;
      if (primo) { primo.focus(); return; }

      var oggetto = (scelta ? scelta.text : 'Richiesta generale') + ' - ' + nome.value.trim();
      var corpo = msg.value.trim() + '\n\n' + nome.value.trim() + '\n' + email.value.trim() + (tel && tel.value.trim() ? '\nTel. ' + tel.value.trim() : '');
      window.location.href = 'mailto:risopavan@gmail.com?subject=' + encodeURIComponent(oggetto) + '&body=' + encodeURIComponent(corpo);
    });
    modulo.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true') errore(e.target, '');
    });
  }


  // Filiera: le tappe si accendono una dopo l'altra la prima volta che la
  // sezione entra in vista (lo stile è in css/style.css, "Filiera")
  var riduci = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-filiera]').forEach(function (filiera) {
    if (riduci || !('IntersectionObserver' in window)) return;
    filiera.classList.add('is-armed');
    var io = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (v.isIntersecting) { filiera.classList.add('is-on'); io.disconnect(); }
      });
    }, { threshold: 0.15 });
    io.observe(filiera);
  });

  // Galleria "Un anno in risaia": la prima foto parte allargata, con hover/focus/tap
  // si allarga quella scelta senza scatti passando sugli spazi tra le foto
  document.querySelectorAll('[data-galleria]').forEach(function (galleria) {
    var voci = galleria.querySelectorAll('figure');
    if (!voci.length) return;
    galleria.classList.add('is-pronta');
    var attiva = function (el) {
      voci.forEach(function (v) { v.classList.toggle('is-attiva', v === el); });
    };
    galleria.addEventListener('pointerover', function (e) {
      if (e.pointerType === 'touch') return;
      var fig = e.target.closest('figure');
      if (fig && galleria.contains(fig)) attiva(fig);
    });
    galleria.addEventListener('mouseleave', function () { attiva(voci[0]); });
    galleria.addEventListener('click', function (e) {
      var fig = e.target.closest('figure');
      if (fig && galleria.contains(fig)) attiva(fig);
    });
    galleria.addEventListener('focusin', function (e) {
      var fig = e.target.closest('figure');
      if (fig && galleria.contains(fig)) attiva(fig);
    });
  });

  // Indice laterale fisso (TOC): evidenzia la sezione in lettura nella colonna destra,
  // centra la voce attiva su mobile e aggiorna la barra di avanzamento lettura
  document.querySelectorAll('[data-toc]').forEach(function (toc) {
    var lista = toc.querySelector('.toc__lista');
    var contenitore = toc.closest('.pagina-toc');
    var corpo = contenitore && contenitore.querySelector('.pagina-toc__corpo');
    var link = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    var coppie = link.map(function (a) {
      var id = a.getAttribute('href').slice(1);
      return { a: a, sez: document.getElementById(id) };
    }).filter(function (c) { return c.sez; });
    if (!coppie.length) return;

    var attuale = -1;
    var imposta = function (idx) {
      if (idx === attuale) return;
      attuale = idx;
      coppie.forEach(function (c, i) {
        var on = i === idx;
        c.a.classList.toggle('is-attiva', on);
        if (on) c.a.setAttribute('aria-current', 'location');
        else c.a.removeAttribute('aria-current');
      });
      if (lista && lista.scrollWidth > lista.clientWidth) {
        var target = coppie[idx].a.parentElement;
        lista.scrollTo({
          left: Math.max(0, target.offsetLeft - (lista.clientWidth - target.offsetWidth) / 2),
          behavior: riduci ? 'auto' : 'smooth'
        });
      }
    };

    var aggiorna = function () {
      var testataH = testata ? testata.offsetHeight : 76;
      var tocH = window.innerWidth <= 900 ? toc.offsetHeight : 0;
      if (corpo) {
        var r = corpo.getBoundingClientRect();
        var tot = Math.max(1, r.height - window.innerHeight + testataH + tocH);
        var p = Math.min(1, Math.max(0, (testataH + tocH - r.top) / tot));
        toc.style.setProperty('--progresso', p.toFixed(4));
      }
      var fine = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;
      if (fine) { imposta(coppie.length - 1); return; }
      var soglia = Math.max(testataH + tocH + 36, window.innerHeight * 0.28);
      var idx = 0;
      for (var i = 0; i < coppie.length; i++) {
        if (coppie[i].sez.getBoundingClientRect().top <= soglia) idx = i;
      }
      imposta(idx);
    };

    var inCoda = false;
    var suScroll = function () {
      if (inCoda) return;
      inCoda = true;
      requestAnimationFrame(function () { inCoda = false; aggiorna(); });
    };

    window.addEventListener('scroll', suScroll, { passive: true });
    window.addEventListener('resize', suScroll, { passive: true });
    window.addEventListener('hashchange', aggiorna);
    aggiorna();
  });

  // Tappe della famiglia: compaiono progressivamente allo scroll
  document.querySelectorAll('[data-rivela]').forEach(function (lista) {
    if (riduci || !('IntersectionObserver' in window)) return;
    var voci = lista.querySelectorAll(':scope > li');
    if (!voci.length) return;
    lista.classList.add('is-armed');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-on');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    voci.forEach(function (v) { io.observe(v); });
  });

  // Selettore anteprima coppie di font per il cliente (4 opzioni, persistenza via localStorage e ?font=1..4)
  (function () {
    var opzioni = [
      { id: '1', titolo: 'Opzione 1', coppia: 'Satisfy + Alegreya Sans' },
      { id: '2', titolo: 'Opzione 2', coppia: 'Playwrite IT Moderna + Onest' },
      { id: '3', titolo: 'Opzione 3', coppia: 'Dancing Script + Plus Jakarta' },
      { id: '4', titolo: 'Opzione 4', coppia: 'Courgette + Figtree' }
    ];
    var valida = function (id) {
      return opzioni.some(function (o) { return o.id === id; }) ? id : null;
    };

    var iniziale = null;
    try {
      iniziale = valida(new URLSearchParams(window.location.search).get('font'));
    } catch (e) {}
    if (!iniziale) {
      try {
        iniziale = valida(window.localStorage.getItem('pavan-font-opt'));
      } catch (e) {}
    }
    iniziale = iniziale || '1';

    var barra = document.createElement('aside');
    barra.className = 'font-barra';
    barra.setAttribute('aria-label', 'Selettore opzioni font');

    var etichetta = document.createElement('span');
    etichetta.className = 'font-barra__etichetta';
    etichetta.textContent = 'Font';
    barra.appendChild(etichetta);

    var gruppo = document.createElement('div');
    gruppo.className = 'font-barra__opzioni';
    gruppo.setAttribute('role', 'group');
    gruppo.setAttribute('aria-label', 'Scegli una coppia di font');

    var bottoni = opzioni.map(function (opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'font-barra__btn';
      btn.setAttribute('data-font-scelta', opt.id);
      btn.title = opt.titolo + ': ' + opt.coppia;
      btn.setAttribute('aria-pressed', 'false');
      var pref = document.createElement('span');
      pref.className = 'font-barra__prefisso';
      pref.textContent = 'Opzione ';
      btn.appendChild(pref);
      btn.appendChild(document.createTextNode(opt.id));
      gruppo.appendChild(btn);
      return btn;
    });
    barra.appendChild(gruppo);

    var info = document.createElement('span');
    info.className = 'font-barra__info';
    info.setAttribute('aria-live', 'polite');
    barra.appendChild(info);

    var chiudiBtn = document.createElement('button');
    chiudiBtn.type = 'button';
    chiudiBtn.className = 'font-barra__chiudi';
    chiudiBtn.title = 'Riduci / mostra barra font';
    barra.appendChild(chiudiBtn);

    var impostaFont = function (id) {
      var scelta = valida(id) || '1';
      if (scelta === '1') {
        document.documentElement.removeAttribute('data-font-opzione');
      } else {
        document.documentElement.setAttribute('data-font-opzione', scelta);
      }
      try {
        window.localStorage.setItem('pavan-font-opt', scelta);
      } catch (e) {}
      bottoni.forEach(function (btn, idx) {
        btn.setAttribute('aria-pressed', String(opzioni[idx].id === scelta));
      });
      var opt = opzioni[Number(scelta) - 1];
      info.textContent = opt ? opt.coppia : '';
    };

    var ridotta = false;
    try {
      ridotta = window.sessionStorage.getItem('pavan-font-barra-ridotta') === '1';
    } catch (e) {}

    var aggiornaRidotta = function () {
      barra.classList.toggle('is-ridotta', ridotta);
      chiudiBtn.textContent = ridotta ? 'Aa' : '×';
      chiudiBtn.setAttribute('aria-label', ridotta ? 'Mostra barra selezione font' : 'Riduci barra font');
    };

    gruppo.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-font-scelta]');
      if (btn) impostaFont(btn.getAttribute('data-font-scelta'));
    });

    chiudiBtn.addEventListener('click', function () {
      ridotta = !ridotta;
      try {
        window.sessionStorage.setItem('pavan-font-barra-ridotta', ridotta ? '1' : '0');
      } catch (e) {}
      aggiornaRidotta();
    });

    impostaFont(iniziale);
    aggiornaRidotta();
    document.body.appendChild(barra);
  })();
})();
