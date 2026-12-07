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
// =================================================

(function () {
  var annuncio = document.getElementById('annuncio-carrello');
  function annuncia(testo) { if (annuncio) { annuncio.textContent = ''; setTimeout(function () { annuncio.textContent = testo; }, 30); } }

  if (!window.ShopifyBuy || !ShopifyBuy.UI) {
    document.querySelectorAll('[data-prodotti]').forEach(function (g) { mostraAvviso(g, 'errore'); });
    document.querySelectorAll('[data-carrello]').forEach(function (b) { b.disabled = true; b.title = 'Carrello non disponibile'; });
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
      events: { afterRender: function (cart) { aggiungiCestini(cart); aggiornaConta(cart); } },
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
  function schedaHTML(p, i) {
    var v = p.variants && p.variants[0];
    var prezzo = importo(v && v.price);
    var confronto = importo(v && v.compareAtPrice);
    var esaurito = !disponibile(p) && !disponibile(v);
    var piuFormati = p.variants && p.variants.length > 1;
    var url = 'prodotto.html?id=' + idNumerico(p.id);
    var foto = p.images && p.images[0];
    var sotto = p.productType || (v && v.title && v.title !== 'Default Title' ? v.title : '');
    if (piuFormati) sotto = (sotto ? sotto + ', ' : '') + p.variants.length + ' formati';

    var etichetta = esaurito
      ? '<span class="etichetta etichetta--esaurito">Esaurito</span>'
      : (p.productType ? '<span class="etichetta">' + esc(p.productType) + '</span>' : '');

    var bottone;
    if (esaurito) {
      bottone = '<button class="aggiungi" type="button" disabled aria-label="' + esc(p.title) + ': esaurito">' + ICONE.piu + '</button>';
    } else if (piuFormati) {
      bottone = '<a class="aggiungi" href="' + url + '" aria-label="Scegli il formato di ' + esc(p.title) + '">' + ICONE.freccia + '</a>';
    } else {
      bottone = '<button class="aggiungi" type="button" data-aggiungi="' + i + '" aria-label="Aggiungi ' + esc(p.title) + ' al carrello">' + ICONE.piu + ICONE.ok + '</button>';
    }

    return '<article class="scheda' + (esaurito ? ' is-esaurito' : '') + '" data-tipo="' + esc(p.productType || '') + '">' +
      '<div class="scheda__foto' + (foto ? '' : ' scheda__foto--vuota') + '">' + etichetta +
        (foto ? '<img src="' + esc(fotoPiccola(foto.src)) + '" alt="" loading="lazy" decoding="async">' : ICONE.foto) +
      '</div>' +
      '<div class="scheda__corpo">' +
        '<h3 class="scheda__titolo"><a href="' + url + '">' + esc(p.title) + '</a></h3>' +
        (sotto ? '<p class="scheda__sotto">' + esc(sotto) + '</p>' : '') +
        '<div class="scheda__piede">' +
          '<p class="prezzo">' + (piuFormati ? '<small>da </small>' : '') + formatta(prezzo) +
            (confronto && confronto.valore > prezzo.valore ? '<s>' + formatta(confronto) + '</s>' : '') + '</p>' +
          bottone +
        '</div>' +
      '</div>' +
    '</article>';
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

      griglia.querySelectorAll('[data-aggiungi]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = lista[+btn.dataset.aggiungi];
          aggiungi(btn, p);
        });
      });

      if (griglia.dataset.filtri !== undefined) montaFiltri(griglia, lista);
    }).catch(function (err) {
      console.error(err);
      mostraAvviso(griglia, 'errore');
    });
  }

  function aggiungi(btn, p) {
    if (btn.classList.contains('is-attesa')) return;
    btn.classList.add('is-attesa');
    carrelloPronto.then(function (cart) {
      return cart.addVariantToCart(p.variants[0], 1, false);
    }).then(function () {
      btn.classList.remove('is-attesa');
      btn.classList.add('is-aggiunto');
      annuncia(p.title + ' aggiunto al carrello.');
      setTimeout(function () { btn.classList.remove('is-aggiunto'); }, 1800);
    }).catch(function (err) {
      console.error(err);
      btn.classList.remove('is-attesa');
      annuncia('Non siamo riusciti ad aggiungere ' + p.title + ' al carrello. Riprova.');
    });
  }

  function montaFiltri(griglia, lista) {
    var box = document.querySelector('[data-filtri-box]');
    var conta = document.querySelector('[data-conta-prodotti]');
    function scriviConta(n) { if (conta) conta.textContent = n + (n === 1 ? ' prodotto' : ' prodotti'); }
    scriviConta(lista.length);

    var tipi = [];
    lista.forEach(function (p) { if (p.productType && tipi.indexOf(p.productType) === -1) tipi.push(p.productType); });
    if (!box || tipi.length < 2) return;

    box.innerHTML = ['Tutti'].concat(tipi).map(function (t, i) {
      return '<button type="button" aria-pressed="' + (i === 0) + '" data-tipo="' + (i === 0 ? '' : esc(t)) + '">' + esc(t) + '</button>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var n = 0;
      griglia.querySelectorAll('.scheda').forEach(function (s) {
        var ok = !b.dataset.tipo || s.dataset.tipo === b.dataset.tipo;
        s.hidden = !ok;
        if (ok) n++;
      });
      scriviConta(n);
    });
  }

  document.querySelectorAll('[data-prodotti]').forEach(montaGriglia);

  // ---------- Pagina prodotto ----------
  function mostraDisponibilita(component) {
    var scheda = component.view && component.view.wrapper;
    if (!scheda || !component.model) return;
    var esaurito = !component.model.availableForSale;
    scheda.classList.toggle('is-esaurito', esaurito);
    if (!esaurito) return;
    var box = scheda.querySelector('.main-image-wrapper') || scheda.querySelector('.shopify-buy__product-img-wrapper');
    if (box && !box.querySelector('.badge-esaurito')) {
      var badge = document.createElement('span');
      badge.className = 'badge-esaurito';
      badge.textContent = 'Esaurito';
      box.appendChild(badge);
    }
  }

  var dettaglio = document.getElementById('prodotto-singolo');
  if (dettaglio) {
    var id = new URLSearchParams(location.search).get('id');
    if (!id || !/^\d+$/.test(id)) {
      location.replace('shop.html');
      return;
    }
    var nomeBriciole = document.querySelector('[data-nome-prodotto]');
    var trovato = false;

    uiPronta.then(function (ui) {
      return ui.createComponent('product', {
        id: id,
        node: dettaglio,
        moneyFormat: FORMATO_PREZZO,
        options: conOpzioni({
          product: {
            iframe: false,
            layout: 'horizontal',
            width: '100%',
            buttonDestination: 'cart',
            contents: {
              img: false, imgWithCarousel: true,
              button: false, buttonWithQuantity: true,
              quantityIncrement: true, quantityDecrement: true,
              description: true
            },
            events: {
              afterRender: function (c) {
                trovato = true;
                mostraDisponibilita(c);
                if (c.model && c.model.title) {
                  document.title = c.model.title + ' | ' + TITOLO_SITO;
                  if (nomeBriciole) nomeBriciole.textContent = c.model.title;
                }
              }
            },
            text: { button: 'Aggiungi al carrello', outOfStock: 'Esaurito', unavailable: 'Non disponibile' }
          }
        })
      });
    }).then(function () {
      // il componente segnala gli errori solo in console: se dopo qualche secondo
      // il prodotto non è stato disegnato, lo diciamo a chi guarda
      setTimeout(function () {
        if (trovato) return;
        dettaglio.innerHTML = '<div class="avviso"><strong>Prodotto non trovato</strong>Forse non è più in vendita online.' +
          '<br><a class="btn btn--bordo" href="shop.html">Torna allo shop</a></div>';
      }, 6000);
    });
  }
})();
