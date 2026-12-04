// ================= Impostazioni =================
var SHOPIFY = {
  domain: 'agricola-pavan.myshopify.com',
  storefrontAccessToken: '714535834dee8c4055278b7a9ccc1a51'
};
var COLLEZIONE_ID = '1796393753613';   // collezione usata da Home e Shop
var QUANTI_IN_EVIDENZA = 2;           // prodotti in Home
var PRODOTTI_EVIDENZA_FISSI = [];     // oppure ID scelti a mano, es. ['10967680483656']
var FORMATO_PREZZO = '%E2%82%AC%7B%7Bamount_with_comma_separator%7D%7D'; // €10,00
var TITOLO_SITO = 'Riseria';
// =================================================

var client = ShopifyBuy.buildClient(SHOPIFY);

// Da "gid://shopify/Product/123" a "123"
function idNumerico(id) {
  var raw = id.indexOf('gid://') === 0 ? id : atob(id);
  return raw.split('/').pop();
}

// ---------- Badge "Esaurito" ----------
// Usa il dato availableForSale che il Buy Button ha già: nessuna richiesta in più.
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

// ---------- Card cliccabile ----------
// Click in qualunque punto della card → pagina prodotto.
// Click sul pulsante (o sulla quantità) → lo gestisce Shopify: aggiunge al carrello.
function rendiCliccabile(component) {
  var scheda = component.view && component.view.wrapper;
  if (!scheda || !component.model) return;
  var card = scheda.closest('.card') || scheda; // in Home la card ha anche l'etichetta
  if (card.dataset.cliccabile) return;          // afterRender scatta più volte: aggancia una volta sola

  var destinazione = '#prodotto/' + idNumerico(component.model.id);
  card.dataset.cliccabile = '1';
  card.classList.add('scheda-cliccabile');
  card.setAttribute('role', 'link');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', component.model.title);

  card.addEventListener('click', function (e) {
    if (e.target.closest('button, input, select, a')) return;
    location.hash = destinazione;
  });
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target === card) location.hash = destinazione;
  });
}

// ---------- Cestino nel carrello ----------
// Aggiunge a ogni riga un pulsante che porta la quantità a 0:
// è lo stesso comando che Shopify usa con "−" o scrivendo 0, e Shopify toglie la riga.
var ICONA_CESTINO =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';

// Quando una riga arriva a 0, Shopify la toglie solo a fine animazione ("animationend").
// Se per qualche motivo l'animazione non parte, la riga resterebbe bloccata:
// dopo 400 ms, se è ancora lì, la togliamo noi.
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
    btn.innerHTML = ICONA_CESTINO;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      cart.updateItem(riga.id, 0);
    });
    riga.appendChild(btn);
  });
}

var testiEsaurito = { "outOfStock": "Esaurito", "unavailable": "Non disponibile" };

// iframe: false su tutti i pezzi → l'HTML finisce nella pagina e lo stila css/style.css
var comuni = {
  "cart": {
    "iframe": false,
    "events": { "afterRender": aggiungiCestini },
    "text": {
      "title": "Carrello",
      "total": "Subtotale",
      "empty": "Il carrello è vuoto.",
      "notice": "Spedizione e sconti calcolati al checkout.",
      "button": "Procedi al checkout"
    }
  },
  "lineItem": { "iframe": false },
  "toggle": { "iframe": false },
  "productSet": {
    "iframe": false,
    "text": { "nextPageButton": "Mostra altri prodotti" }
  }
};

function unisci(extra) {
  var out = {};
  for (var k in comuni) out[k] = comuni[k];
  for (var j in extra) out[j] = extra[j];
  return out;
}

// Card prodotto usata in Home e Shop: il pulsante aggiunge al carrello
var schedaProdotto = {
  "iframe": false,
  "buttonDestination": "cart",
  "contents": { "options": false },
  "events": {
    "afterRender": function (c) { mostraDisponibilita(c); rendiCliccabile(c); }
  },
  "text": { "button": "Aggiungi al carrello", "outOfStock": testiEsaurito.outOfStock, "unavailable": testiEsaurito.unavailable }
};

// Pagina di dettaglio: foto, descrizione, quantità
var dettaglioProdotto = {
  "iframe": false,
  "layout": "horizontal",
  "width": "100%",            // fa scaricare la foto a 1000px invece di 280px (più nitida)
  "buttonDestination": "cart",
  "contents": {
    "img": false,
    "imgWithCarousel": true,
    "button": false,
    "buttonWithQuantity": true,
    "quantityIncrement": true,
    "quantityDecrement": true,
    "description": true
  },
  "events": {
    "afterRender": function (c) {
      mostraDisponibilita(c);
      if (c.model && c.model.title) document.title = c.model.title + ' – ' + TITOLO_SITO;
    }
  },
  "text": { "button": "Aggiungi al carrello", "outOfStock": testiEsaurito.outOfStock, "unavailable": testiEsaurito.unavailable }
};

var uiPronta = ShopifyBuy.UI.onReady(client);

// ---------- Home: griglia "In evidenza" ----------
function montaEvidenza(ui) {
  var griglia = document.getElementById('griglia-evidenza');
  var ids = PRODOTTI_EVIDENZA_FISSI.length
    ? Promise.resolve(PRODOTTI_EVIDENZA_FISSI)
    : client.collection
        .fetchWithProducts('gid://shopify/Collection/' + COLLEZIONE_ID, { productsFirst: QUANTI_IN_EVIDENZA })
        .then(function (c) {
          return c.products.slice(0, QUANTI_IN_EVIDENZA).map(function (p) { return idNumerico(p.id); });
        });

  return ids.then(function (lista) {
    griglia.innerHTML = '';
    if (!lista.length) {
      griglia.innerHTML = '<p class="stato">Nessun prodotto disponibile.</p>';
      return;
    }
    lista.forEach(function (id) {
      var card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = '<span class="etichetta">In evidenza</span>';
      var slot = document.createElement('div');
      card.appendChild(slot);
      griglia.appendChild(card);

      ui.createComponent('product', {
        id: id,
        node: slot,
        moneyFormat: FORMATO_PREZZO,
        options: unisci({ "product": schedaProdotto })
      });
    });
  }).catch(function (err) {
    console.error(err);
    griglia.innerHTML = '<p class="stato">Impossibile caricare i prodotti.</p>';
  });
}

// ---------- Shop: componente collection ----------
function montaShop(ui) {
  ui.createComponent('collection', {
    id: COLLEZIONE_ID,
    node: document.getElementById('collezione-shop'),
    moneyFormat: FORMATO_PREZZO,
    options: unisci({ "product": schedaProdotto })
  });
}

// ---------- Pagina prodotto: cambia a seconda dell'ID nell'indirizzo ----------
var slotDettaglio = null;

function montaDettaglio(ui, id) {
  var contenitore = document.getElementById('prodotto-singolo');

  // Toglie il prodotto mostrato prima (se c'era)
  if (slotDettaglio) {
    ui.components.product = ui.components.product.filter(function (c) {
      return c.node !== slotDettaglio;
    });
  }
  contenitore.innerHTML = '';
  slotDettaglio = document.createElement('div');
  contenitore.appendChild(slotDettaglio);

  ui.createComponent('product', {
    id: id,
    node: slotDettaglio,
    moneyFormat: FORMATO_PREZZO,
    options: unisci({ "product": dettaglioProdotto })
  });
}

// ---------- Navigazione ----------
// #home · #shop · #prodotto/<id>
var montate = {};
var dettaglioCorrente = null;

function mostra() {
  var parti = (location.hash || '#home').slice(1).split('/');
  var nome = parti[0];
  var id = parti[1];

  if (nome === 'prodotto' && !id) { location.hash = '#shop'; return; }
  if (['home', 'shop', 'prodotto'].indexOf(nome) === -1) nome = 'home';

  document.querySelectorAll('.pagina').forEach(function (p) {
    p.classList.toggle('attiva', p.id === 'pagina-' + nome);
  });
  document.querySelectorAll('nav a').forEach(function (a) {
    a.classList.toggle('attivo', a.dataset.pagina === nome);
  });
  window.scrollTo(0, 0);
  if (nome !== 'prodotto') document.title = TITOLO_SITO + ' – Demo e-commerce';

  if (nome === 'prodotto') {
    if (id !== dettaglioCorrente) {
      dettaglioCorrente = id;
      uiPronta.then(function (ui) { montaDettaglio(ui, id); });
    }
  } else if (!montate[nome]) {
    montate[nome] = true;
    uiPronta.then(nome === 'home' ? montaEvidenza : montaShop);
  }
}

window.addEventListener('hashchange', mostra);
mostra();
