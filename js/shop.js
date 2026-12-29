// =========================================================
// Shop: Shopify Buy Button
// - card prodotto disegnate da noi (Home, Shop, "Altri prodotti")
// - carrello di Shopify aperto dal pulsante in testata, su ogni pagina
// - pagina prodotto (prodotto.html?id=...) con il componente "product"
// =========================================================

// ================= Impostazioni =================
var SHOPIFY = {
  domain: 'agricola-pavan.myshopify.com',
  storefrontAccessToken: '56dfc5a083d26f2c477f53a7c2cb3510'
};
var COLLEZIONE_ID = '704387055959';  // collezione mostrata in Home e nello Shop
var FORMATO_PREZZO = '%E2%82%AC%7B%7Bamount_with_comma_separator%7D%7D'; // €10,00
var TITOLO_SITO = 'Azienda Agricola Pavan';
// Metafield di categoria mostrati accanto alla descrizione, nell'ordine indicato.
// key = identificatore del metafield su Shopify (namespace "shopify"), nome = etichetta in pagina.
var METAFIELD_SCHEDA = [
  { key: 'dietary-preferences', nome: 'Preferenze alimentari' },
  { key: 'allergen-information', nome: 'Allergeni' },
  { key: 'storage-requirements', nome: 'Conservazione' }
];
// =================================================

(function () {
  var annuncio = document.getElementById('annuncio-carrello');
  function annuncia(testo) { if (annuncio) { annuncio.textContent = ''; setTimeout(function () { annuncio.textContent = testo; }, 30); } }

  if (!window.ShopifyBuy || !ShopifyBuy.UI) {
    document.querySelectorAll('[data-prodotti]').forEach(function (g) { mostraAvviso(g, 'errore'); });
    document.querySelectorAll('[data-carrello]').forEach(function (b) { b.disabled = true; b.title = 'Carrello non disponibile'; });
    var pd = document.getElementById('prodotto-singolo');
    if (pd) { pd.removeAttribute('aria-busy'); mostraAvviso(pd, 'errore'); }
    return;
  }

  var client = ShopifyBuy.buildClient(SHOPIFY);
  var uiPronta = ShopifyBuy.UI.onReady(client);

  // ---------- Utilità ----------
  function idNumerico(id) {
    var raw = String(id).indexOf('gid://') === 0 ? String(id) : atob(id);
    return raw.split('/').pop();
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function importo(prezzo) {
    if (prezzo == null) return null;
    if (typeof prezzo === 'object') return { valore: parseFloat(prezzo.amount), valuta: prezzo.currencyCode || 'EUR' };
    return { valore: parseFloat(prezzo), valuta: 'EUR' };
  }
  function formatta(p) {
    if (!p || isNaN(p.valore)) return '';
    return new Intl.NumberFormat('it-IT', { style: 'currency', currency: p.valuta }).format(p.valore);
  }
  function fotoPiccola(src) {
    if (!src) return '';
    return src + (src.indexOf('?') === -1 ? '?' : '&') + 'width=720';
  }
  function disponibile(x) {
    return x && (x.availableForSale !== undefined ? x.availableForSale : x.available !== false);
  }

  var ICONE = {
    piu: '<svg class="icona icona-piu" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    ok: '<svg class="icona icona-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    freccia: '<svg class="icona icona-piu" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    foto: '<svg class="icona" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
    cestino: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>'
  };

  // ---------- Carrello ----------
  // Rimozione di una riga: Shopify la toglie a fine animazione. Se l'animazione
  // non parte la riga resterebbe bloccata: dopo 400 ms la togliamo noi.
  function rimozioneSicura(cart) {
    var view = cart.view;
    if (!view || view._rimozioneSicura || typeof view.animateRemoveNode !== 'function') return;
    view._rimozioneSicura = true;
    var originale = view.animateRemoveNode.bind(view);
    view.animateRemoveNode = function (id) {
      originale(id);
      setTimeout(function () {
        var riga = document.getElementById(id);
        if (riga && riga.parentNode) view.removeNode(riga);
      }, 400);
    };
  }

  function aggiungiCestini(cart) {
    rimozioneSicura(cart);
    var contenitore = (cart.view && cart.view.wrapper) || cart.node;
    if (!contenitore) return;
    contenitore.querySelectorAll('.shopify-buy__cart-item').forEach(function (riga) {
      if (riga.querySelector('.btn-cestino')) return;
      var titolo = riga.querySelector('.shopify-buy__cart-item__title');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-cestino';
      btn.setAttribute('aria-label', 'Rimuovi ' + (titolo ? titolo.textContent : 'articolo') + ' dal carrello');
      btn.title = 'Rimuovi dal carrello';
      btn.innerHTML = ICONE.cestino;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        cart.updateItem(riga.id, 0);
      });
      riga.appendChild(btn);
    });
  }

  var ultimoConteggio = null;
  function aggiornaConta(cart) {
    var righe = (cart.model && cart.model.lineItems) || [];
    var n = righe.reduce(function (s, r) { return s + (r.quantity || 0); }, 0);
    document.querySelectorAll('[data-conta]').forEach(function (el) {
      el.textContent = n;
      el.hidden = n === 0;
      if (ultimoConteggio !== null && n > ultimoConteggio) {
        el.classList.remove('salto'); void el.offsetWidth; el.classList.add('salto');
      }
    });
    document.querySelectorAll('[data-carrello]').forEach(function (b) {
      b.setAttribute('aria-label', n ? 'Apri il carrello, ' + n + (n === 1 ? ' articolo' : ' articoli') : 'Apri il carrello');
    });
    ultimoConteggio = n;
  }

  var opzioniComuni = {
    cart: {
      iframe: false,
      popup: false,
      events: {
        afterInit: function (cart) {
          if (cart && cart.checkout) {
            cart.checkout.open = function (url) {
              var dest = url || (cart.model && cart.model.webUrl);
              if (dest) window.location.assign(dest);
            };
          }
        },
        afterRender: function (cart) { aggiungiCestini(cart); aggiornaConta(cart); }
      },
      text: {
        title: 'Carrello',
        total: 'Subtotale',
        empty: 'Il carrello è vuoto.',
        notice: 'Spedizione calcolata al checkout.',
        button: 'Vai al pagamento'
      }
    },
    lineItem: { iframe: false },
    toggle: { iframe: false },
    productSet: { iframe: false }
  };
  function conOpzioni(extra) {
    var out = {};
    for (var k in opzioniComuni) out[k] = opzioniComuni[k];
    for (var j in extra) out[j] = extra[j];
    return out;
  }

  var carrelloPronto = uiPronta.then(function (ui) {
    return ui.createCart({ moneyFormat: FORMATO_PREZZO, options: opzioniComuni });
  });

  document.querySelectorAll('[data-carrello]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      // Shopify chiude il carrello a ogni click fuori da esso: questo click non deve arrivare al documento
      e.stopPropagation();
      carrelloPronto.then(function (cart) { if (cart) cart.open(); });
    });
  });

  // ---------- Card prodotto ----------
  // Card: foto su fondo chiaro, nome, formati,
  // prezzo del formato scelto, quantità e pulsante "Aggiungi" squadrato.
  function schedaHTML(p, i) {
    var varianti = p.variants || [];
    var opzioni = (p.options || []).filter(function (o) { return !(o.name === 'Title' && o.values.length === 1); });
    var v = varianti.filter(disponibile)[0] || varianti[0];
    var esaurito = !varianti.some(disponibile);
    var url = 'prodotto.html?id=' + idNumerico(p.id);
    var foto = p.images && p.images[0];
    // formati scelti dalla card solo con un'unica opzione (es. peso); altrimenti si sceglie nella scheda
    var formati = opzioni.length === 1 && varianti.length > 1 && varianti.length <= 4;
    var complesso = opzioni.length > 1 || (varianti.length > 4);

    var etichetta = esaurito
      ? '<span class="etichetta etichetta--esaurito">Esaurito</span>'
      : (p.productType ? '<span class="etichetta">' + esc(p.productType) + '</span>' : '');

    var scelta = formati ? '<div class="scheda__formati" role="group" aria-label="Formato di ' + esc(p.title) + '">' +
      varianti.map(function (x, k) {
        return '<button type="button" data-variante="' + k + '" aria-pressed="' + (x === v) + '"' + (disponibile(x) ? '' : ' disabled') + '>' + esc(x.title) + '</button>';
      }).join('') + '</div>' : '';

    var compra;
    if (esaurito) {
      compra = '<button class="btn scheda__btn" type="button" disabled>Esaurito</button>';
    } else if (complesso) {
      compra = '<a class="btn scheda__btn" href="' + url + '">Scegli</a>';
    } else {
      compra = '<div class="mini-q" role="group" aria-label="Quantità di ' + esc(p.title) + '">' +
          '<button type="button" data-q="-1" aria-label="Una in meno" disabled><svg class="icona" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button>' +
          '<output data-q-val aria-live="polite">1</output>' +
          '<button type="button" data-q="1" aria-label="Una in più"><svg class="icona" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg></button>' +
        '</div>' +
        '<button class="btn scheda__btn" type="button" data-aggiungi="' + i + '" aria-label="Aggiungi ' + esc(p.title) + ' al carrello">' +
          '<svg class="icona" aria-hidden="true"><use href="#i-carrello"/></svg><span>Aggiungi</span></button>';
    }

    return '<article class="scheda' + (esaurito ? ' is-esaurito' : '') + '" data-tipo="' + esc(p.productType || '') + '" data-indice="' + i + '">' +
      '<div class="scheda__foto' + (foto ? '' : ' scheda__foto--vuota') + '">' + etichetta +
        (foto ? '<img src="' + esc(fotoPiccola(foto.src)) + '" alt="" loading="lazy" decoding="async">' : ICONE.foto) +
      '</div>' +
      '<div class="scheda__corpo">' +
        '<h3 class="scheda__titolo"><a href="' + url + '">' + esc(p.title) + '</a></h3>' +
        '<div class="scheda__riga">' +
          scelta +
          '<p class="prezzo" data-prezzo>' + prezzoHTML(v, complesso) + '</p>' +
        '</div>' +
        '<div class="scheda__piede">' +
          '<div class="scheda__compra">' + compra + '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }
  function prezzoHTML(v, da) {
    var prezzo = importo(v && v.price), confronto = importo(v && v.compareAtPrice);
    return (da ? '<small>da </small>' : '') + formatta(prezzo) +
      (confronto && prezzo && confronto.valore > prezzo.valore ? '<s>' + formatta(confronto) + '</s>' : '');
  }

  function attivaScheda(scheda, p) {
    var varianti = p.variants || [];
    var v = varianti.filter(disponibile)[0] || varianti[0];
    var q = 1;
    var val = scheda.querySelector('[data-q-val]');
    var meno = scheda.querySelector('[data-q="-1"]');
    var piu = scheda.querySelector('[data-q="1"]');
    scheda.querySelectorAll('[data-variante]').forEach(function (b) {
      b.addEventListener('click', function () {
        v = varianti[+b.dataset.variante];
        scheda.querySelectorAll('[data-variante]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        scheda.querySelector('[data-prezzo]').innerHTML = prezzoHTML(v, false);
      });
    });
    scheda.querySelectorAll('[data-q]').forEach(function (b) {
      b.addEventListener('click', function () {
        q = Math.min(99, Math.max(1, q + +b.dataset.q));
        val.textContent = q;
        meno.disabled = q <= 1;
        piu.disabled = q >= 99;
      });
    });
    var btn = scheda.querySelector('[data-aggiungi]');
    if (btn) btn.addEventListener('click', function () { aggiungi(btn, p, v, q); });
  }

  function scheletri(n) {
    var s = '';
    for (var i = 0; i < n; i++) {
      s += '<div class="scheda scheda--scheletro" aria-hidden="true"><div class="scheda__foto"></div>' +
        '<div class="scheda__corpo"><div class="riga-finta" style="width:70%"></div><div class="riga-finta" style="width:40%"></div>' +
        '<div class="riga-finta" style="width:30%;margin-top:24px"></div></div></div>';
    }
    return s;
  }

  function mostraAvviso(griglia, tipo) {
    griglia.removeAttribute('aria-busy');
    griglia.innerHTML = tipo === 'vuoto'
      ? '<div class="avviso"><strong>Lo shop si sta riempiendo</strong>Per ora i prodotti online sono pochi. In negozio trovi tutto: chiamaci al <a href="tel:+393483648609">348 364 8609</a>.</div>'
      : '<div class="avviso"><strong>Non riusciamo a caricare i prodotti</strong>Controlla la connessione e ricarica la pagina, oppure ordina per telefono al <a href="tel:+393483648609">348 364 8609</a>.' +
        '<br><button class="btn btn--bordo" type="button" onclick="location.reload()">Ricarica</button></div>';
  }

  var collezione = null;
  function caricaCollezione() {
    if (!collezione) {
      collezione = client.collection
        .fetchWithProducts('gid://shopify/Collection/' + COLLEZIONE_ID, { productsFirst: 100 })
        .then(function (c) { return (c && c.products) || []; });
    }
    return collezione;
  }

  function montaGriglia(griglia) {
    var quanti = griglia.dataset.prodotti === 'tutti' ? Infinity : parseInt(griglia.dataset.prodotti, 10) || 4;
    var escludi = griglia.dataset.escludi || '';
    griglia.setAttribute('aria-busy', 'true');
    griglia.innerHTML = scheletri(quanti === Infinity ? 4 : Math.min(quanti, 4));

    caricaCollezione().then(function (tutti) {
      var lista = tutti.filter(function (p) { return idNumerico(p.id) !== escludi; }).slice(0, quanti);
      if (!lista.length) {
        if (griglia.dataset.nascondiVuoto !== undefined) { var s = griglia.closest('section'); if (s) s.hidden = true; return; }
        mostraAvviso(griglia, 'vuoto');
        return;
      }
      griglia.removeAttribute('aria-busy');
      griglia.innerHTML = lista.map(schedaHTML).join('');

      griglia.querySelectorAll('.scheda[data-indice]').forEach(function (sc) { attivaScheda(sc, lista[+sc.dataset.indice]); });

      if (griglia.dataset.filtri !== undefined) montaFiltri(griglia, lista);
    }).catch(function (err) {
      console.error(err);
      mostraAvviso(griglia, 'errore');
    });
  }

  function aggiungi(btn, p, v, q) {
    if (btn.classList.contains('is-attesa')) return;
    var testo = btn.querySelector('span');
    btn.classList.add('is-attesa');
    carrelloPronto.then(function (cart) {
      return cart.addVariantToCart(v || p.variants[0], q || 1, false);
    }).then(function () {
      btn.classList.remove('is-attesa');
      btn.classList.add('is-aggiunto');
      if (testo) testo.textContent = 'Aggiunto';
      var nome = p.title + (v && v.title !== 'Default Title' ? ', ' + v.title : '');
      annuncia((q > 1 ? q + ' × ' : '') + nome + ' nel carrello.');
      setTimeout(function () { btn.classList.remove('is-aggiunto'); if (testo) testo.textContent = 'Aggiungi'; }, 1800);
    }).catch(function (err) {
      console.error(err);
      btn.classList.remove('is-attesa');
      annuncia('Non siamo riusciti ad aggiungere ' + p.title + ' al carrello. Riprova.');
    });
  }

  function montaFiltri(griglia, lista) {
    var box = document.querySelector('[data-filtri-box]');
    var conta = document.querySelector('[data-conta-prodotti]');
    var ordina = document.querySelector('[data-ordina]');
    var cercaForm = document.querySelector('[data-cerca-form]');
    var cerca = document.querySelector('[data-cerca]');
    var pulisci = document.querySelector('[data-cerca-pulisci]');
    function scriviConta(n) { if (conta) conta.textContent = n + (n === 1 ? ' prodotto' : ' prodotti'); }
    scriviConta(lista.length);

    function normalizza(s) {
      var str = String(s || '').toLowerCase();
      return str.normalize ? str.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : str;
    }
    function parolaIntera(testo, termine) {
      if (!testo || !termine) return false;
      var escRe = termine.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp('(^|[^a-z0-9])' + escRe + '([^a-z0-9]|$)').test(testo);
    }

    var schede = [].slice.call(griglia.querySelectorAll('.scheda[data-indice]')).map(function (el, ordine) {
      var p = lista[+el.dataset.indice] || {};
      var varianti = p.variants || [];
      var disp = varianti.filter(disponibile);
      var attive = disp.length ? disp : varianti;
      var prezzi = attive.map(function (v) { var pr = importo(v && v.price); return pr && !isNaN(pr.valore) ? pr.valore : Infinity; });
      var formatiProdotto = [];
      varianti.forEach(function (v) {
        if (v && v.title && v.title !== 'Default Title' && formatiProdotto.indexOf(v.title) === -1) formatiProdotto.push(v.title);
      });
      var titoloNorm = normalizza(p.title);
      var tipoNorm = normalizza(p.productType);
      var formatiNorm = normalizza(formatiProdotto.join(' '));
      var descNorm = normalizza(p.description);
      return {
        el: el,
        ordine: ordine,
        tipo: p.productType || '',
        titolo: (p.title || '').toLowerCase(),
        titoloNorm: titoloNorm,
        tipoNorm: tipoNorm,
        formatiNorm: formatiNorm,
        descNorm: descNorm,
        disponibile: disp.length > 0,
        formati: formatiProdotto,
        prezzo: prezzi.length ? Math.min.apply(null, prezzi) : Infinity,
        rilevanza: 0,
        testo: [titoloNorm, tipoNorm, formatiNorm, descNorm].join(' ')
      };
    });

    var stato = { modo: 'tutti', valore: '', query: cerca ? cerca.value : '' };
    var vuoto = null;

    function assicuraVuoto() {
      if (vuoto) return vuoto;
      vuoto = document.createElement('div');
      vuoto.className = 'avviso';
      vuoto.setAttribute('data-nessun-risultato', '');
      vuoto.hidden = true;
      vuoto.innerHTML = '<strong>Nessun prodotto trovato</strong>Prova con un\'altra parola chiave o azzera i filtri.' +
        '<br><button class="btn btn--bordo" type="button" data-azzera-filtri>Mostra tutti</button>';
      vuoto.querySelector('[data-azzera-filtri]').addEventListener('click', function () {
        stato.modo = 'tutti';
        stato.valore = '';
        stato.query = '';
        if (cerca) cerca.value = '';
        if (box) {
          box.querySelectorAll('button').forEach(function (x, idx) {
            x.setAttribute('aria-pressed', String(idx === 0));
          });
        }
        applicaFiltri();
        if (cerca) cerca.focus();
      });
      griglia.appendChild(vuoto);
      return vuoto;
    }

    function punteggioRicerca(s, q, termini) {
      var punti = 0;
      if (q && s.titoloNorm.indexOf(q) !== -1) {
        punti += parolaIntera(s.titoloNorm, q) ? 120 : 80;
      }
      termini.forEach(function (t) {
        if (s.titoloNorm.indexOf(t) !== -1) punti += parolaIntera(s.titoloNorm, t) ? 50 : 30;
        if (s.tipoNorm.indexOf(t) !== -1 || s.formatiNorm.indexOf(t) !== -1) punti += 15;
        if (s.descNorm.indexOf(t) !== -1) punti += parolaIntera(s.descNorm, t) ? 8 : 2;
      });
      return punti;
    }

    function ordinaSchede() {
      var criterio = ordina ? ordina.value : 'default';
      var ricercaAttiva = Boolean(normalizza(stato.query).trim());
      var copia = schede.slice().sort(function (a, b) {
        if (criterio === 'prezzo-asc') return a.prezzo - b.prezzo || b.rilevanza - a.rilevanza || a.ordine - b.ordine;
        if (criterio === 'prezzo-desc') return b.prezzo - a.prezzo || b.rilevanza - a.rilevanza || a.ordine - b.ordine;
        if (criterio === 'nome') return a.titolo.localeCompare(b.titolo, 'it');
        if (ricercaAttiva) return b.rilevanza - a.rilevanza || a.ordine - b.ordine;
        return a.ordine - b.ordine;
      });
      copia.forEach(function (s) { griglia.appendChild(s.el); });
      if (vuoto) griglia.appendChild(vuoto);
    }

    function applicaFiltri() {
      var q = normalizza(stato.query).trim();
      var termini = q ? q.split(/\s+/) : [];
      var n = 0;

      if (pulisci) pulisci.hidden = !String(stato.query || '').trim();

      schede.forEach(function (s) {
        var okFiltro = true;
        if (stato.modo === 'tipo') okFiltro = s.tipo === stato.valore;
        else if (stato.modo === 'formato') okFiltro = s.formati.indexOf(stato.valore) !== -1;
        else if (stato.modo === 'disponibili') okFiltro = s.disponibile;

        var okRicerca = !termini.length || termini.every(function (t) { return s.testo.indexOf(t) !== -1; });
        var ok = okFiltro && okRicerca;
        s.rilevanza = ok && termini.length ? punteggioRicerca(s, q, termini) : 0;
        s.el.hidden = !ok;
        if (ok) {
          n++;
          if (stato.modo === 'formato') {
            s.el.querySelectorAll('[data-variante]').forEach(function (vb) {
              if (vb.textContent.trim() === stato.valore && vb.getAttribute('aria-pressed') !== 'true') vb.click();
            });
          }
        }
      });

      ordinaSchede();
      scriviConta(n);
      if (n === 0) {
        assicuraVuoto().hidden = false;
      } else if (vuoto) {
        vuoto.hidden = true;
      }
    }

    if (box) {
      var tipi = [], formati = [];
      schede.forEach(function (s) {
        if (s.tipo && tipi.indexOf(s.tipo) === -1) tipi.push(s.tipo);
        s.formati.forEach(function (f) { if (formati.indexOf(f) === -1) formati.push(f); });
      });

      var voci = [{ testo: 'Tutti', modo: 'tutti', valore: '' }];
      if (tipi.length >= 2) {
        tipi.forEach(function (t) { voci.push({ testo: t, modo: 'tipo', valore: t }); });
      } else {
        if (tipi.length === 1 && !schede.every(function (s) { return s.tipo === tipi[0]; })) {
          voci.push({ testo: tipi[0], modo: 'tipo', valore: tipi[0] });
        }
        if (formati.length >= 2) {
          formati.forEach(function (f) { voci.push({ testo: f, modo: 'formato', valore: f }); });
        }
        if (schede.some(function (s) { return !s.disponibile; })) {
          voci.push({ testo: 'Disponibili', modo: 'disponibili', valore: '' });
        }
      }

      box.innerHTML = voci.map(function (v, i) {
        return '<button type="button" aria-pressed="' + (i === 0) + '" data-filtro="' + v.modo + '" data-valore="' + esc(v.valore) + '">' + esc(v.testo) + '</button>';
      }).join('');

      box.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        stato.modo = b.dataset.filtro || 'tutti';
        stato.valore = b.dataset.valore || '';
        applicaFiltri();
      });
    }

    if (cercaForm) {
      cercaForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!cerca) return;
        stato.query = cerca.value;
        applicaFiltri();
        if (window.innerWidth <= 900) cerca.blur();
      });
    }

    if (cerca) {
      var aggiornaRicerca = function () {
        stato.query = cerca.value;
        applicaFiltri();
      };
      cerca.addEventListener('input', aggiornaRicerca);
      cerca.addEventListener('search', aggiornaRicerca);
      cerca.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && cerca.value) {
          e.preventDefault();
          cerca.value = '';
          stato.query = '';
          applicaFiltri();
        }
      });
    }

    if (stato.query) applicaFiltri();

    if (pulisci) {
      pulisci.addEventListener('click', function () {
        if (cerca) { cerca.value = ''; cerca.focus(); }
        stato.query = '';
        applicaFiltri();
      });
    }

    if (ordina) {
      ordina.addEventListener('change', ordinaSchede);
    }
  }

  document.querySelectorAll('[data-prodotti]').forEach(montaGriglia);

  // ---------- Pagina prodotto ----------
  // Scheda disegnata da noi con i dati di Shopify (client.product.fetch):
  // galleria, formati, quantità, subtotale e, sotto, la descrizione divisa in sezioni.

  // Tiene solo testo e pochi tag innocui della descrizione scritta su Shopify
  var TAG_AMMESSI = { P: 'p', UL: 'ul', OL: 'ol', LI: 'li', B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', BR: 'br',
    H1: 'h3', H2: 'h3', H3: 'h3', H4: 'h4', H5: 'h4', H6: 'h4',
    TABLE: 'table', THEAD: 'thead', TBODY: 'tbody', TR: 'tr', TH: 'th', TD: 'td' };
  function pulisci(nodo, dest) {
    nodo.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { dest.appendChild(document.createTextNode(n.nodeValue)); return; }
      if (n.nodeType !== 1) return;
      var tag = TAG_AMMESSI[n.tagName];
      if (!tag) { pulisci(n, dest); return; }
      // <li><p>…</p></li> di Shopify: il <p> dentro la voce non serve
      if (tag === 'p' && dest.tagName === 'LI') { pulisci(n, dest); return; }
      var el = document.createElement(tag);
      dest.appendChild(el);
      pulisci(n, el);
    });
    return dest;
  }
  // ---- La descrizione, riga per riga ----
  // Regola concordata: la prima riga è il sottotitolo; poi un'introduzione;
  // poi sezioni, ognuna con una riga-titolo seguita da righe "Voce: valore".
  // Conta solo il testo delle righe, non la formattazione usata su Shopify.
  var BLOCCHI = { P: 1, LI: 1, H3: 1, H4: 1, UL: 1, OL: 1, TR: 1, TABLE: 1, THEAD: 1, TBODY: 1, DIV: 1 };
  function righeDi(radice) {
    var righe = [], cur = document.createElement('span');
    function chiudi() {
      if (cur.textContent.replace(/\s+/g, '')) righe.push({ html: cur.innerHTML.trim(), testo: cur.textContent.replace(/\s+/g, ' ').trim() });
      cur = document.createElement('span');
    }
    (function giro(nodo, dentro) {
      nodo.childNodes.forEach(function (n) {
        if (n.nodeType === 3) { dentro.appendChild(document.createTextNode(n.nodeValue)); return; }
        if (n.nodeType !== 1) return;
        if (n.tagName === 'BR') { chiudi(); dentro = cur; return; }
        if (BLOCCHI[n.tagName]) { chiudi(); giro(n, cur); chiudi(); dentro = cur; return; }
        if (n.tagName === 'TD' || n.tagName === 'TH') { dentro.appendChild(document.createTextNode(' ')); giro(n, dentro); return; }
        var el = n.cloneNode(false);
        dentro.appendChild(el);
        giro(n, el);
      });
    })(radice, cur);
    chiudi();
    return righe;
  }
  var VOCE = /^([^:]{1,48}?)\s*:\s*(\S.*)$/;
  function eTitolo(riga, dopo) {
    var t = riga.testo.replace(/\s*:\s*$/, '');
    return t.length <= 80 && !VOCE.test(t) && !/[.!?]$/.test(t) && !!dopo && VOCE.test(dopo.testo);
  }
  function leggiDescrizione(html) {
    var radice = pulisci(new DOMParser().parseFromString(html || '', 'text/html').body, document.createElement('div'));
    var righe = righeDi(radice);
    var out = { sottotitolo: righe.length ? righe.shift().testo : '', intro: [], sezioni: [] };
    var sez = null;
    righe.forEach(function (r, i) {
      if (eTitolo(r, righe[i + 1])) {
        sez = { titolo: r.testo.replace(/\s*:\s*$/, ''), righe: [] };
        out.sezioni.push(sez);
      } else if (sez) {
        sez.righe.push(r);
      } else {
        out.intro.push(r);
      }
    });
    return out;
  }
  // una voce = una cella della griglia; i valori lunghi prendono tutta la riga
  function cellaVoce(voce, valore, classe) {
    var cl = (classe ? [classe] : []).concat(valore.length > 38 ? ['pd-voci__lunga'] : []).join(' ');
    return '<div' + (cl ? ' class="' + cl + '"' : '') + '><dt>' + esc(voce) + '</dt><dd>' + esc(valore) + '</dd></div>';
  }
  function htmlSezione(sez) {
    var corpo = '', voci = [];
    function versaVoci() {
      if (!voci.length) return;
      corpo += '<dl class="pd-voci">' + voci.join('') + '</dl>';
      voci = [];
    }
    sez.righe.forEach(function (r) {
      var m = VOCE.exec(r.testo);
      if (!m) { versaVoci(); corpo += '<p>' + r.html + '</p>'; return; }
      var valore = m[2];
      var dicui = /\(\s*(di cui[^:]*):\s*([^)]*)\)/i.exec(valore);
      if (dicui) valore = valore.replace(dicui[0], '').trim();
      voci.push(cellaVoce(m[1], valore, ''));
      if (dicui) voci.push(cellaVoce(dicui[1], dicui[2].trim(), 'pd-voci__dicui'));
    });
    versaVoci();
    return corpo;
  }

  function nomeOpzione(s) {
    s = String(s || '');
    if (/^(peso|formato|size|taglia|title)$/i.test(s)) return 'Formato';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  // "500g" → 0.5 (kg); serve per il prezzo al chilo
  function chili(v) {
    var m = /(\d+(?:[.,]\d+)?)\s*(kg|g)\b/i.exec(v && v.title || '');
    if (!m) return null;
    var n = parseFloat(m[1].replace(',', '.'));
    return m[2].toLowerCase() === 'kg' ? n : n / 1000;
  }
  function fotoGrande(src, w) {
    if (!src) return '';
    return src + (src.indexOf('?') === -1 ? '?' : '&') + 'width=' + (w || 1200);
  }

  var ICONE_PD = {
    piantina: '<svg class="icona" aria-hidden="true"><use href="#i-piantina"/></svg>',
    furgone: '<svg class="icona" aria-hidden="true"><use href="#i-furgone"/></svg>',
    carrello: '<svg class="icona" aria-hidden="true"><use href="#i-carrello"/></svg>'
  };

  // Metafield di categoria (Storefront API diretta: il Buy Button non li legge).
  // I valori sono metaobject: servono il permesso unauthenticated_read_metaobjects
  // sul token. Senza, Shopify restituisce references vuoti e il riquadro resta nascosto.
  function caricaScheda(nodo, idProdotto) {
    var box = nodo.querySelector('[data-scheda]');
    if (!box || !METAFIELD_SCHEDA.length || !window.fetch) return;
    var gid = String(idProdotto).indexOf('gid://') === 0 ? String(idProdotto) : 'gid://shopify/Product/' + idNumerico(idProdotto);
    var query = 'query SchedaProdotto($id: ID!) { product(id: $id) { metafields(identifiers: [' +
      METAFIELD_SCHEDA.map(function (m) { return '{namespace: "' + (m.namespace || 'shopify') + '", key: "' + m.key + '"}'; }).join(',') +
      ']) { key type value reference { ...Voce } references(first: 25) { nodes { ...Voce } } } } }' +
      ' fragment Voce on Metaobject { label: field(key: "label") { value } name: field(key: "name") { value } }';

    fetch('https://' + SHOPIFY.domain + '/api/2025-01/graphql.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': SHOPIFY.storefrontAccessToken },
      body: JSON.stringify({ query: query, variables: { id: gid } })
    }).then(function (r) { return r.json(); }).then(function (json) {
      var campi = (json && json.data && json.data.product && json.data.product.metafields) || [];
      var righe = [];
      campi.forEach(function (m, i) {
        var valori = valoriMetafield(m);
        if (valori.length) righe.push(cellaVoce(METAFIELD_SCHEDA[i].nome, valori.join(', '), ''));
      });
      if (!righe.length) return;
      box.querySelector('dl').innerHTML = righe.join('');
      box.hidden = false;
      nodo.querySelector('[data-dettagli]').hidden = false;
    }).catch(function (err) { console.warn('Metafield non disponibili', err); });
  }
  function valoriMetafield(m) {
    if (!m) return [];
    var nomeVoce = function (n) { return n && ((n.label && n.label.value) || (n.name && n.name.value)) || ''; };
    if (/metaobject_reference/.test(m.type)) {
      var nodi = m.references ? m.references.nodes : (m.reference ? [m.reference] : []);
      return nodi.map(nomeVoce).filter(Boolean);
    }
    if (/reference/.test(m.type)) return [];
    if (m.type === 'boolean') return [m.value === 'true' ? 'Sì' : 'No'];
    if (m.type.indexOf('list.') === 0) { try { return JSON.parse(m.value).map(String).filter(Boolean); } catch (e) { return []; } }
    return m.value ? [m.value] : [];
  }

  function montaProdotto(nodo, p) {
    var varianti = p.variants || [];
    var opzioni = (p.options || []).filter(function (o) { return !(o.name === 'Title' && o.values.length === 1); });
    var foto = p.images || [];
    var descr = leggiDescrizione(p.descriptionHtml);
    var tutteEsaurite = !varianti.some(disponibile);
    var unaOpzione = opzioni.length === 1;

    var scelta = {};
    var primaDisponibile = varianti.filter(disponibile)[0] || varianti[0];
    (primaDisponibile && primaDisponibile.selectedOptions || []).forEach(function (o) { scelta[o.name] = o.value; });
    var quantita = 1;

    function varianteScelta() {
      return varianti.filter(function (v) {
        return (v.selectedOptions || []).every(function (o) { return !(o.name in scelta) || scelta[o.name] === o.value; });
      })[0] || null;
    }
    function variantePer(nome, valore) {
      return varianti.filter(function (v) {
        return (v.selectedOptions || []).every(function (o) { return o.name === nome ? o.value === valore : (!(o.name in scelta) || scelta[o.name] === o.value); });
      })[0] || null;
    }
    function valoreOpzione(x) { return typeof x === 'object' ? x.value : x; }

    // ---- markup ----
    var galleria = '<div class="pd-galleria">' +
      '<div class="pd-foto' + (foto.length ? '' : ' pd-foto--vuota') + '" data-foto>' +
        (tutteEsaurite ? '<span class="etichetta etichetta--esaurito">Esaurito</span>' : (p.productType ? '<span class="etichetta">' + esc(p.productType) + '</span>' : '')) +
        (foto.length ? '<img src="' + esc(fotoGrande(foto[0].src)) + '" alt="' + esc(foto[0].altText || p.title) + '" data-foto-grande>' : ICONE.foto) +
      '</div>' +
      (foto.length > 1 ? '<div class="pd-miniature" role="group" aria-label="Foto del prodotto">' + foto.map(function (f, i) {
        return '<button type="button" class="pd-miniatura' + (f.width && f.width < 700 ? ' pd-miniatura--piccola' : '') + '" data-miniatura="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Foto ' + (i + 1) + ' di ' + foto.length + '">' +
          '<img src="' + esc(fotoGrande(f.src, 320)) + '" alt="" decoding="async"></button>';
      }).join('') + '</div>' : '') +
    '</div>';

    var scelte = opzioni.map(function (o, k) {
      return '<fieldset class="pd-scelta">' +
        // con un'opzione sola "1kg / 500g" si spiega da sé: la scritta resta per chi usa un lettore di schermo
        '<legend' + (unaOpzione ? ' class="nascosto"' : '') + '>' + esc(nomeOpzione(o.name)) + '</legend>' +
        '<div class="pd-formati">' + o.values.map(function (x) {
          var val = valoreOpzione(x);
          var v = variantePer(o.name, val);
          var idCampo = 'opz-' + k + '-' + val.replace(/\W+/g, '');
          return '<input type="radio" class="nascosto" name="opz-' + k + '" id="' + idCampo + '" value="' + esc(val) + '" data-opzione="' + esc(o.name) + '"' +
              (scelta[o.name] === val ? ' checked' : '') + (v && !disponibile(v) ? ' data-esaurita' : '') + '>' +
            '<label class="pd-formato" for="' + idCampo + '">' + esc(val) + '</label>';
        }).join('') + '</div>' +
      '</fieldset>';
    }).join('');

    var info = '<div class="pd-info">' +
      '<h1 class="pd-titolo">' + esc(p.title) + '</h1>' +
      (descr.sottotitolo ? '<p class="pd-apertura">' + esc(descr.sottotitolo) + '</p>' : '') +
      // tutto l'acquisto in un riquadro: formato e prezzo, poi quantità e pulsante
      '<div class="pd-acquisto">' +
        '<div class="pd-riga">' + scelte +
          '<p class="pd-prezzo"><span><b data-prezzo></b><s data-confronto hidden></s></span><small data-al-kg></small></p>' +
        '</div>' +
        '<div class="pd-barra">' +
          '<div class="pd-quantita" role="group" aria-label="Quantità">' +
            '<button type="button" data-meno aria-label="Una confezione in meno"><svg class="icona" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button>' +
            '<input type="number" inputmode="numeric" min="1" max="99" value="1" aria-label="Quantità" data-quantita>' +
            '<button type="button" data-piu aria-label="Una confezione in più"><svg class="icona" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg></button>' +
          '</div>' +
          '<button type="button" class="btn pd-compra" data-compra>' + ICONE_PD.carrello + '<span data-compra-testo></span><span class="pd-compra__totale" data-totale hidden></span></button>' +
        '</div>' +
        '<p class="pd-esito" data-esito role="status"></p>' +
      '</div>' +
      '<ul class="pd-fatti">' +
        '<li>' + ICONE_PD.piantina + '<span>Dalla famiglia Pavan, Garbagna Novarese</span></li>' +
        '<li>' + ICONE_PD.furgone + '<span>Consegna in 5-10 giorni lavorativi</span></li>' +
      '</ul>' +
    '</div>';

    // ---- descrizione: una riga per sezione, titolo a sinistra e contenuto a destra.
    // Ogni sezione si apre e si chiude dal titolo; la prima parte aperta. ----
    var nBlocchi = 0;
    var blocco = function (titolo, corpo, classe, aperto, extra) {
      var k = ++nBlocchi;
      return '<div class="pd-blocco' + (aperto ? ' is-aperto' : '') + '"' + (extra || '') + '>' +
        '<h2 class="pd-blocco__titolo"><button type="button" id="pd-t' + k + '" aria-expanded="' + !!aperto + '" aria-controls="pd-c' + k + '">' +
          '<span>' + esc(titolo) + '</span>' +
          '<span class="pd-blocco__segno" aria-hidden="true"><svg class="icona" viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6"/></svg></span>' +
        '</button></h2>' +
        '<div class="pd-blocco__corpo" id="pd-c' + k + '" role="region" aria-labelledby="pd-t' + k + '"' + (aperto ? '' : ' inert') + '>' +
          '<div class="pd-blocco__dentro' + (classe ? ' ' + classe : '') + '">' + corpo + '</div></div></div>';
    };
    var blocchi = [];
    if (descr.intro.length) blocchi.push(blocco('Descrizione', descr.intro.map(function (r) { return '<p>' + r.html + '</p>'; }).join(''), 'pd-testo', true));
    descr.sezioni.forEach(function (sz) { blocchi.push(blocco(sz.titolo, htmlSezione(sz), '', !blocchi.length)); });
    var dettagli = '<section class="pd-dettagli" aria-label="Dettagli del prodotto"' + (blocchi.length ? '' : ' hidden') + ' data-dettagli>' +
      blocchi.join('') +
      blocco('Altre informazioni', '<dl class="pd-voci"></dl>', '', false, ' hidden data-scheda') +
    '</section>';

    nodo.innerHTML = '<div class="pd' + (tutteEsaurite ? ' is-esaurito' : '') + '">' + galleria + info + '</div>' + dettagli;

    // ---- comportamento ----
    var $ = function (s) { return nodo.querySelector(s); };
    var imgGrande = $('[data-foto-grande]');
    var campoQ = $('[data-quantita]');
    var btnCompra = $('[data-compra]');
    var testoCompra = $('[data-compra-testo]');
    var esito = $('[data-esito]');

    // foto piccole (es. un'etichetta da 240px): intere, al centro, senza sgranarle
    if (imgGrande) {
      var misura = function () { imgGrande.parentNode.classList.toggle('is-piccola', imgGrande.naturalWidth > 0 && imgGrande.naturalWidth < 700); };
      imgGrande.addEventListener('load', misura);
      if (imgGrande.complete) misura();
    }
    function mostraFoto(i) {
      if (!imgGrande || !foto[i]) return;
      imgGrande.src = fotoGrande(foto[i].src);
      imgGrande.alt = foto[i].altText || p.title;
      nodo.querySelectorAll('[data-miniatura]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.miniatura === i)); });
    }
    nodo.querySelectorAll('[data-miniatura]').forEach(function (b) {
      b.addEventListener('click', function () { mostraFoto(+b.dataset.miniatura); });
    });

    function aggiornaPrezzo() {
      var v = varianteScelta();
      var pr = importo(v && v.price);
      var cf = importo(v && v.compareAtPrice);
      $('[data-prezzo]').textContent = formatta(pr);
      var s = $('[data-confronto]');
      s.hidden = !(cf && pr && cf.valore > pr.valore);
      if (!s.hidden) s.textContent = formatta(cf);
      var kg = chili(v);
      $('[data-al-kg]').textContent = kg && kg !== 1 && pr ? formatta({ valore: pr.valore / kg, valuta: pr.valuta }) + ' al kg' : '';

      var ok = v && disponibile(v);
      btnCompra.disabled = !ok;
      testoCompra.innerHTML = ok ? 'Aggiungi<span class="pd-compra__lungo"> al carrello</span>' : (tutteEsaurite ? 'Esaurito' : 'Formato esaurito');
      // il totale serve solo da due confezioni in su: con una è il prezzo scritto sopra
      var totale = $('[data-totale]');
      totale.hidden = !(ok && pr && quantita > 1);
      totale.textContent = totale.hidden ? '' : formatta({ valore: pr.valore * quantita, valuta: pr.valuta });

      // la foto del formato scelto, se Shopify ne ha una
      if (v && v.image && imgGrande) {
        var idx = foto.map(function (f) { return f.src.split('?')[0]; }).indexOf(v.image.src.split('?')[0]);
        if (idx > -1) mostraFoto(idx);
      }
    }

    nodo.querySelectorAll('[data-opzione]').forEach(function (r) {
      r.addEventListener('change', function () { scelta[r.dataset.opzione] = r.value; esito.textContent = ''; aggiornaPrezzo(); });
    });

    function impostaQ(n) {
      quantita = Math.min(99, Math.max(1, parseInt(n, 10) || 1));
      campoQ.value = quantita;
      $('[data-meno]').disabled = quantita <= 1;
      $('[data-piu]').disabled = quantita >= 99;
      aggiornaPrezzo();
    }
    $('[data-meno]').addEventListener('click', function () { impostaQ(quantita - 1); });
    $('[data-piu]').addEventListener('click', function () { impostaQ(quantita + 1); });
    campoQ.addEventListener('change', function () { impostaQ(campoQ.value); });

    btnCompra.addEventListener('click', function (e) {
      e.stopPropagation(); // il carrello di Shopify si chiude a ogni click sul documento
      var v = varianteScelta();
      if (!v || btnCompra.classList.contains('is-attesa')) return;
      btnCompra.classList.add('is-attesa');
      esito.textContent = '';
      carrelloPronto.then(function (cart) {
        return cart.addVariantToCart(v, quantita, false).then(function () { return cart; });
      }).then(function (cart) {
        btnCompra.classList.remove('is-attesa');
        var nome = p.title + (v.title !== 'Default Title' ? ', ' + v.title : '');
        esito.textContent = (quantita > 1 ? quantita + ' × ' : '') + nome + ' nel carrello.';
        cart.open();
      }).catch(function (err) {
        console.error(err);
        btnCompra.classList.remove('is-attesa');
        esito.textContent = 'Non siamo riusciti ad aggiungerlo al carrello. Riprova o chiamaci al 348 364 8609.';
        esito.classList.add('is-errore');
      });
    });

    impostaQ(1);
    caricaScheda(nodo, p.id);

    // apri / chiudi le sezioni della descrizione
    nodo.querySelectorAll('.pd-blocco__titolo button').forEach(function (b) {
      b.addEventListener('click', function () {
        var riga = b.closest('.pd-blocco');
        var aperto = riga.classList.toggle('is-aperto');
        b.setAttribute('aria-expanded', String(aperto));
        var corpo = document.getElementById(b.getAttribute('aria-controls'));
        if (aperto) corpo.removeAttribute('inert'); else corpo.setAttribute('inert', '');
      });
    });
  }

  var dettaglio = document.getElementById('prodotto-singolo');
  if (dettaglio) {
    var id = new URLSearchParams(location.search).get('id');
    if (!id || !/^\d+$/.test(id)) {
      location.replace('shop.html');
      return;
    }
    var nomeBriciole = document.querySelector('[data-nome-prodotto]');
    var nonTrovato = function () {
      dettaglio.removeAttribute('aria-busy');
      dettaglio.innerHTML = '<div class="avviso"><strong>Prodotto non trovato</strong>Forse non è più in vendita online.' +
        '<br><a class="btn btn--bordo" href="shop.html">Torna allo shop</a></div>';
    };

    client.product.fetch('gid://shopify/Product/' + id).then(function (p) {
      if (!p) { nonTrovato(); return; }
      dettaglio.removeAttribute('aria-busy');
      montaProdotto(dettaglio, p);
      document.title = p.title + ' | ' + TITOLO_SITO;
      if (nomeBriciole) nomeBriciole.textContent = p.title;
      var meta = document.querySelector('meta[name="description"]');
      if (meta && p.description) meta.content = p.description.slice(0, 155);
    }).catch(function (err) {
      console.error(err);
      nonTrovato();
    });
  }
})();
