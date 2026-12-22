// Comportamenti comuni a tutte le pagine
(function () {
  var testata = document.querySelector('.testata');

  // Testata: diventa piena quando si scorre la pagina
  if (testata && testata.classList.contains('testata--sopra')) {
    var aggiorna = function () { testata.classList.toggle('is-scrollata', window.scrollY > 40); };
    aggiorna();
    window.addEventListener('scroll', aggiorna, { passive: true });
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
    var errore = function (campo, testo) {
      var box = document.getElementById(campo.id + '-errore');
      campo.setAttribute('aria-invalid', testo ? 'true' : 'false');
      if (box) box.textContent = testo || '';
    };
    modulo.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = modulo.elements.nome, email = modulo.elements.email, msg = modulo.elements.messaggio;
      var tel = modulo.elements.telefono, arg = modulo.elements.argomento;
      var primo = null;
      errore(nome, nome.value.trim() ? '' : 'Scrivi il tuo nome.');
      if (!nome.value.trim()) primo = primo || nome;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      errore(email, emailOk ? '' : 'Serve un indirizzo email valido, per risponderti.');
      if (!emailOk) primo = primo || email;
      errore(msg, msg.value.trim() ? '' : 'Scrivi il messaggio.');
      if (!msg.value.trim()) primo = primo || msg;
      if (primo) { primo.focus(); return; }

      var oggetto = (arg && arg.value ? arg.value : 'Informazioni') + ' - ' + nome.value.trim();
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

  // Mappa territoriale: lente luminosa che rivela campi e rogge al passaggio
  document.querySelectorAll('[data-mappa-luce]').forEach(function (svg) {
    var vbDesktop = svg.getAttribute('viewBox');
    var vbMobile = svg.getAttribute('data-vb-mobile');
    var mobili = Array.prototype.slice.call(svg.querySelectorAll('[data-pos-mobile]')).map(function (el) {
      return { el: el, desk: el.getAttribute('transform') || '', mob: el.getAttribute('data-pos-mobile') };
    });
    if (vbDesktop && vbMobile && window.matchMedia) {
      var mqMappa = window.matchMedia('(max-width: 600px)');
      var applicaMappa = function (e) {
        var isMob = e.matches;
        svg.setAttribute('viewBox', isMob ? vbMobile : vbDesktop);
        mobili.forEach(function (m) {
          m.el.setAttribute('transform', isMob ? m.mob : m.desk);
        });
      };
      applicaMappa(mqMappa);
      if (mqMappa.addEventListener) mqMappa.addEventListener('change', applicaMappa);
      else if (mqMappa.addListener) mqMappa.addListener(applicaMappa);
    }

    var cerchio = svg.querySelector('.dove__lente-cerchio');
    if (!cerchio || riduci) return;
    var tx = -200, ty = -200, cx = -200, cy = -200;
    var tr = 95, cr = 95, raf = 0;

    var toSvg = function (clientX, clientY) {
      var ctm = svg.getScreenCTM && svg.getScreenCTM();
      if (ctm) {
        var pt = svg.createSVGPoint();
        pt.x = clientX;
        pt.y = clientY;
        var p = pt.matrixTransform(ctm.inverse());
        return { x: p.x, y: p.y };
      }
      var r = svg.getBoundingClientRect();
      var vb = svg.viewBox.baseVal;
      return {
        x: vb.x + ((clientX - r.left) / r.width) * vb.width,
        y: vb.y + ((clientY - r.top) / r.height) * vb.height
      };
    };

    var passo = function () {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      cr += (tr - cr) * 0.16;
      cerchio.setAttribute('cx', cx.toFixed(1));
      cerchio.setAttribute('cy', cy.toFixed(1));
      cerchio.setAttribute('r', cr.toFixed(1));
      if (Math.abs(tx - cx) > 0.25 || Math.abs(ty - cy) > 0.25 || Math.abs(tr - cr) > 0.25) {
        raf = requestAnimationFrame(passo);
      } else {
        raf = 0;
      }
    };

    var avvia = function () {
      if (!raf) raf = requestAnimationFrame(passo);
    };

    svg.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      if (svg.classList.contains('is-focus-pin')) return;
      var p = toSvg(e.clientX, e.clientY);
      if (!svg.classList.contains('is-attiva')) { cx = p.x; cy = p.y; }
      tx = p.x; ty = p.y;
      tr = 95;
      svg.classList.add('is-attiva');
      avvia();
    });

    svg.addEventListener('pointerleave', function () {
      svg.classList.remove('is-attiva', 'is-focus-pin');
      tr = 95;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    });

    svg.querySelectorAll('.dove__pin').forEach(function (pin) {
      var attivaPin = function () {
        var px = parseFloat(pin.getAttribute('data-pin-x'));
        var py = parseFloat(pin.getAttribute('data-pin-y'));
        if (!isNaN(px) && !isNaN(py)) {
          if (!svg.classList.contains('is-attiva') && !svg.classList.contains('is-focus-pin')) {
            cx = px; cy = py;
          }
          tx = px; ty = py; tr = 128;
        }
        svg.classList.add('is-focus-pin');
        avvia();
      };
      var lasciaPin = function () {
        svg.classList.remove('is-focus-pin');
        tr = 95;
        avvia();
      };
      pin.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') attivaPin(); });
      pin.addEventListener('focusin', attivaPin);
      pin.addEventListener('pointerleave', lasciaPin);
      pin.addEventListener('focusout', lasciaPin);
      if (!pin.classList.contains('dove__pin--link')) {
        pin.addEventListener('click', function (e) {
          e.stopPropagation();
          if (svg.classList.contains('is-focus-pin')) {
            svg.classList.remove('is-focus-pin', 'is-attiva');
            tr = 95;
            if (raf) { cancelAnimationFrame(raf); raf = 0; }
          } else {
            attivaPin();
          }
        });
      }
    });

    svg.addEventListener('click', function (e) {
      if (!e.target.closest('.dove__pin') && svg.classList.contains('is-focus-pin')) {
        svg.classList.remove('is-focus-pin', 'is-attiva');
        tr = 95;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
      }
    });
  });
})();
