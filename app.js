/* ==========================================================================
   Solo Desk Kit — storefront app (vanilla JS, no dependencies)

   - Reads products.json and links.json when served over http(s), so the owner
     can edit either file without touching code.
   - Falls back to copies embedded below (between the fallback markers) when
     the page is opened straight from disk via file://, where browsers block
     fetch(). Run "node build-embed.mjs" after editing the JSON while using
     file://, or use verify.mjs to check that the copies still match.
   - Checkout: links.json holds { links: { "<slug>": { "checkoutUrl": "" } } }.
     An empty checkoutUrl never renders a Buy button. Instead the detail view
     shows a "Checkout link not configured yet" state (see checkoutStateFor).
   ========================================================================== */
(function () {
  'use strict';

  /* fallback:start — generated from products.json + links.json by build-embed.mjs */
  const FALLBACK_PRODUCTS = {
    "store": {
      "name": "Wedding Paper",
      "tagline": "A printable wedding planner and a budget tracker for the big day",
      "currency": "USD",
      "currencySymbol": "$",
      "priceNote": "One-time payment · USD"
    },
    "categories": [
      {
        "id": "spreadsheets",
        "label": "Spreadsheets"
      },
      {
        "id": "printables",
        "label": "Printables"
      }
    ],
    "products": [
      {
        "slug": "wedding-budget-tracker",
        "title": "Wedding Budget & Vendor Tracker",
        "subtitle": "Budget, vendors, payments, guests and gifts in one formula-driven Excel workbook with a dashboard that updates itself.",
        "price": 12,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 67216,
        "cover": "covers/wedding-budget-tracker.svg",
        "coverAlt": "Wedding Budget & Vendor Tracker cover — Excel workbook, $12",
        "accent": "#8c3b58",
        "accentSoft": "#f7e3e8",
        "facts": [
          "8 sheets",
          "1,249 live formulas",
          "100 payment rows",
          "Auto over-budget flags"
        ],
        "description": [
          "Most wedding spreadsheets are a budget table with a guest list bolted on. This one works like a small system: you log each payment once on the Payment Schedule, and the Budget totals, vendor balances, upcoming-payments list and Dashboard all follow from it.",
          "It arrives with a complete fictional sample wedding so you can see every flag, card and chart working before you replace anything with your own plans: 16 budget categories with estimated versus actual, vendor quotes and balances, a 100-row payment schedule with days-until counts, a 100-row guest list linked to gifts, and a thank-you tracker. Recalculated in Excel with zero error cells."
        ],
        "bestFor": "Couples (or planners) who want one calm Excel workbook for the whole wedding budget, vendor payments and guest list — without a subscription app.",
        "includes": [
          "Dashboard with budget, spent/committed, remaining and % paid cards, the next six unpaid instalments, an over-budget count and a planned-versus-actual chart",
          "Budget sheet with 16 editable categories: estimated, actual/committed, paid to date, remaining, still to pay, % used and a status flag",
          "Vendors sheet: 30 rows with contact, quote, deposit paid, balance, next due date and booking status",
          "Payment Schedule: 100 rows where balance, days until and status calculate automatically, with vendors pulled from your Vendors list",
          "Guest List: 100 rows with RSVP, meal, table, +1 and invitation-sent dropdowns, plus an automatic gift-received flag",
          "Gifts: 100 rows with value, received date, automatic follow-up date and thank-you status",
          "Hidden Lists sheet driving every dropdown, an Instructions sheet and print-ready layouts"
        ],
        "deliverables": [
          "../products-v2/wedding-budget-tracker/wedding-budget-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Budget, spent/committed, remaining and % paid; still to pay, due in the next 60 days, over-budget categories and guests confirmed; the next six unpaid instalments; a category table and a planned-versus-actual chart."
          },
          {
            "name": "Budget",
            "detail": "16 editable categories with Estimated Budget, Actual/Committed, Paid to Date, Remaining, Still to Pay, % Used, a Status flag and Notes, plus a TOTAL row and over-budget count."
          },
          {
            "name": "Vendors",
            "detail": "30 formatted rows: vendor, category dropdown, contact, quote, deposit/paid to date, balance, next due date, booking status and notes."
          },
          {
            "name": "Payment Schedule",
            "detail": "100 formatted rows: due date, vendor and category dropdowns, amount due, amount paid, and automatic balance, days until and status."
          },
          {
            "name": "Guest List",
            "detail": "100 formatted rows: guest, party, RSVP, meal, table, +1 and invitation-sent dropdowns, with an automatic gift-received flag."
          },
          {
            "name": "Gifts",
            "detail": "100 formatted rows: from, relationship, gift, value, received date, thank-you status and date sent, with an automatic follow-up date."
          },
          {
            "name": "Instructions",
            "detail": "A five-step getting-started guide, a sheet-by-sheet map and the calculation logic behind each sheet."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet behind the dropdowns: 16 categories, vendor statuses, RSVP options, meal choices, tables and Yes/No."
          }
        ],
        "fileSize": "66 KB"
      },
      {
        "slug": "wedding-planner-pack",
        "title": "Wedding Planner Printable Pack",
        "subtitle": "A 10-page US Letter printable planner for the budget, guests, vendors, 12-month checklist, day-of timeline, seating and vows — print and write by hand.",
        "price": 9,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 10 pages, US Letter",
        "bytes": 172170,
        "cover": "covers/wedding-planner-pack.svg",
        "coverAlt": "Wedding Planner Printable Pack cover — printable PDF, 10 pages, $9",
        "accent": "#54705a",
        "accentSoft": "#e3ece4",
        "facts": [
          "10 pages",
          "US Letter",
          "48-task checklist",
          "Print at home"
        ],
        "description": [
          "One tidy printed home for the whole wedding: budget overview, guest list, vendor contacts, a 12-month checklist that works back from your date, a day-of timeline, ceremony order, seating chart, vows and notes, and a honeymoon planner.",
          "Every page is a fill-in form designed to be printed on US Letter paper and written by hand — no app, no login. The 10 pages use a calm sage-and-blush palette with selectable text and embedded fonts so they print the same everywhere. The PDF is not fillable; you print it and write in it."
        ],
        "bestFor": "Couples planning a wedding of any size who prefer pen and paper, or want one printed binder for the budget, guests and decisions.",
        "includes": [
          "Cover page with space for your names and wedding date",
          "Budget overview: summary boxes, 15 category rows and money notes",
          "Guest list: invited / attending / declined / awaiting counters and 20 guest rows with side, RSVP, meal and notes",
          "Vendor contacts: 8 vendor cards with contact details, deposits, due dates and a booked checkbox",
          "12-month checklist: 48 tasks across 12 monthly sections, working back from your date",
          "Day-of timeline: 18 pre-filled moments with time, who and notes columns",
          "Ceremony order, seating chart (head table, Tables 2–6, floor-plan sketch), vows & notes prompts, and a honeymoon planner"
        ],
        "deliverables": [
          "../products-v2/wedding-planner-pack/wedding-planner-pack.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Title page with space for your names and wedding date."
          },
          {
            "name": "2 · Budget overview",
            "detail": "Summary boxes, 15 category rows and money notes."
          },
          {
            "name": "3 · Guest list",
            "detail": "Invited / attending / declined / awaiting reply counters, plus 20 guest rows with side, RSVP, meal and notes."
          },
          {
            "name": "4 · Vendor contacts",
            "detail": "8 vendor cards with contact details, deposits, due dates and a booked checkbox."
          },
          {
            "name": "5 · 12-month checklist",
            "detail": "48 tasks across 12 monthly sections, working back from your date."
          },
          {
            "name": "6 · Day-of timeline",
            "detail": "18 pre-filled moments with time, who and notes columns."
          },
          {
            "name": "7 · Ceremony order",
            "detail": "Processional order, ceremony elements, words and readings, music cues."
          },
          {
            "name": "8 · Seating chart",
            "detail": "Head table, Tables 2–6, table notes, late changes and a floor-plan sketch."
          },
          {
            "name": "9 · Vows & notes",
            "detail": "Six prompts plus space for notes, readings and toasts."
          },
          {
            "name": "10 · Honeymoon planner",
            "detail": "Trip budget, booking checklist, day-by-day ideas and packing essentials."
          }
        ],
        "fileSize": "168 KB"
      }
    ]
  };
  const FALLBACK_LINKS = {
    "note": "Each product's checkout URL (Stripe-hosted payment link). Checkout is live: after payment Stripe shows the download link and ZIP password on its confirmation page and in the receipt email. Opened over http(s), the site reads this file directly; build-embed.mjs copies it into app.js for file:// use.",
    "links": {
      "wedding-budget-tracker": {
        "checkoutUrl": "https://buy.stripe.com/aFa4gA5Zfcjz8tufIs3ZK10"
      },
      "wedding-planner-pack": {
        "checkoutUrl": "https://buy.stripe.com/00w7sMbjz2IZ6lmao83ZK12"
      }
    }
  };
  /* fallback:end */

  var EMBEDDED_FALLBACK = true;

  var ICON = {
    arrowRight: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3.5 10h12m0 0-4.6-4.6M15.5 10l-4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowLeft: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M16.5 10h-12m0 0 4.6-4.6M4.5 10l4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3 8.4 6.4 11.6 13 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3.5 3.5l9 9m0-9-9 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    warn: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><path d="M8 2.1 14.4 13.2H1.6L8 2.1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 6.3v3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="11.2" r=".95" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><rect x="3" y="7" width="10" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  var state = {
    store: { name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' },
    categories: [],
    products: [],
    bySlug: {},
    linksDoc: null,
    filter: 'all',
    sources: { products: 'embedded', links: 'embedded' },
    activeSlug: null
  };

  var els = {};

  /* ------------------------------ Small helpers ----------------------------- */

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeColor(value, fallback) {
    return (typeof value === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(value.trim())) ? value.trim() : fallback;
  }

  function price(amount) {
    var symbol = (state.store && state.store.currencySymbol) || '$';
    var n = Number(amount);
    if (!isFinite(n)) return symbol + '0';
    var text = Math.abs(n % 1) < 0.005 ? n.toFixed(0) : n.toFixed(2);
    return (n < 0 ? '-' : '') + symbol + text;
  }

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isValidProductsDoc(doc) {
    if (!isObject(doc) || !Array.isArray(doc.products) || doc.products.length === 0) return false;
    if (!isObject(doc.store) || !Array.isArray(doc.categories)) return false;
    return doc.products.every(function (p) {
      return isObject(p) && typeof p.slug === 'string' && p.slug.length > 0 && typeof p.title === 'string' &&
        typeof p.price === 'number' && Array.isArray(p.includes) && Array.isArray(p.deliverables);
    });
  }

  function isValidLinksDoc(doc) {
    return isObject(doc) && isObject(doc.links);
  }

  function categoryLabel(id) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].id === id) return state.categories[i].label;
    }
    return id;
  }

  /* ------------------------------- Data loading ----------------------------- */

  async function loadData() {
    var productsDoc = FALLBACK_PRODUCTS;
    var linksDoc = FALLBACK_LINKS;
    var sources = { products: 'embedded copy', links: 'embedded copy' };

    // Over http(s) the JSON files are the source of truth, so edits go live on reload.
    // Over file:// browsers refuse fetch() for local files, so the embedded copies are used.
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        var pRes = await fetch('products.json', { cache: 'no-store' });
        if (pRes.ok) {
          var pJson = await pRes.json();
          if (isValidProductsDoc(pJson)) { productsDoc = pJson; sources.products = 'products.json'; }
          else console.warn('[storefront] products.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read products.json — using the embedded copy.', err);
      }
      try {
        var lRes = await fetch('links.json', { cache: 'no-store' });
        if (lRes.ok) {
          var lJson = await lRes.json();
          if (isValidLinksDoc(lJson)) { linksDoc = lJson; sources.links = 'links.json'; }
          else console.warn('[storefront] links.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read links.json — using the embedded copy.', err);
      }
    }
    return { productsDoc: productsDoc, linksDoc: linksDoc, sources: sources };
  }

  function applyData(data) {
    var doc = data.productsDoc;
    state.store = Object.assign({ name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' }, doc.store);
    state.categories = Array.isArray(doc.categories) ? doc.categories : [];
    state.products = doc.products.slice();
    state.bySlug = {};
    state.products.forEach(function (p) { state.bySlug[p.slug] = p; });
    state.linksDoc = data.linksDoc;
    state.sources = data.sources;
  }

  /* -------------------------------- Checkout -------------------------------- */

  // Returns { configured, href, reason }. Only absolute http(s) URLs are ever used as an href.
  function checkoutStateFor(slug) {
    var doc = state.linksDoc;
    var links = (doc && doc.links) || {};
    var entry = links[slug];
    var raw = '';
    if (isObject(entry) && typeof entry.checkoutUrl === 'string') raw = entry.checkoutUrl.trim();
    else if (typeof entry === 'string') raw = entry.trim();

    if (!raw) return { configured: false, href: '', reason: 'empty' };

    var href = '';
    if (/^https?:\/\//i.test(raw)) {
      try {
        var parsed = new URL(raw);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') href = parsed.href;
      } catch (err) { href = ''; }
    }
    if (!href) {
      console.warn('[storefront] checkoutUrl for "' + slug + '" is not an http(s) URL — showing the not-configured state instead.');
      return { configured: false, href: '', reason: 'invalid' };
    }
    return { configured: true, href: href, reason: 'ok' };
  }

  /* --------------------------------- Render --------------------------------- */

  function renderFilters() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var chips = [{ id: 'all', label: 'All products', count: singles.length }];
    state.categories.forEach(function (cat) {
      if (cat.id === 'bundle') return;
      var count = singles.filter(function (p) { return p.category === cat.id; }).length;
      if (count > 0) chips.push({ id: cat.id, label: cat.label, count: count });
    });
    els.filters.innerHTML = chips.map(function (chip) {
      return '<button type="button" class="chip" data-filter="' + escapeHTML(chip.id) + '" aria-pressed="' + (chip.id === state.filter ? 'true' : 'false') + '">' +
        escapeHTML(chip.label) + ' <span class="chip__count" aria-hidden="true">' + chip.count + '</span></button>';
    }).join('');
  }

  function cardHTML(p) {
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var href = '#product/' + encodeURIComponent(p.slug);
    return '<article class="card" data-slug="' + escapeHTML(p.slug) + '" data-category="' + escapeHTML(p.category) + '" style="--accent:' + accent + ';--accent-soft:' + soft + '">' +
      '<div class="card__media" data-fallback="' + escapeHTML(p.title) + '">' +
        '<img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" loading="lazy" decoding="async">' +
        '<span class="card__tag">' + escapeHTML(categoryLabel(p.category)) + '</span>' +
      '</div>' +
      '<div class="card__body">' +
        '<h3 class="card__title">' + escapeHTML(p.title) + '</h3>' +
        '<p class="card__sub">' + escapeHTML(p.subtitle) + '</p>' +
        '<div class="card__foot">' +
          '<div>' +
            '<p class="card__price">' + escapeHTML(price(p.price)) + ' <small>' + escapeHTML(state.store.currency) + '</small></p>' +
            '<span class="card__format">' + escapeHTML(p.format) + '</span>' +
          '</div>' +
          '<span class="card__go" aria-hidden="true">View ' + ICON.arrowRight + '</span>' +
        '</div>' +
      '</div>' +
      '<a class="card__hit" href="' + href + '" aria-label="View details for ' + escapeHTML(p.title) + ', ' + escapeHTML(price(p.price)) + '"></a>' +
    '</article>';
  }

  function renderGrid() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    if (singles.length === 0) {
      els.grid.innerHTML = '';
      els['grid-fallback'].hidden = false;
      els['grid-fallback'].textContent = 'No products found. Add products to products.json to see them here.';
      return;
    }
    els['grid-fallback'].hidden = true;
    els.grid.innerHTML = singles.map(cardHTML).join('');
  }

  function applyFilter(filterId, announce) {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var known = filterId === 'all' || singles.some(function (p) { return p.category === filterId; });
    state.filter = known ? filterId : 'all';

    Array.prototype.forEach.call(els.filters.querySelectorAll('.chip'), function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === state.filter ? 'true' : 'false');
    });

    var shown = 0;
    Array.prototype.forEach.call(els.grid.querySelectorAll('.card'), function (card) {
      var match = state.filter === 'all' || card.getAttribute('data-category') === state.filter;
      card.hidden = !match;
      if (match) shown++;
    });

    var text;
    if (state.filter === 'all') text = 'Showing all ' + shown + ' products';
    else text = 'Showing ' + shown + ' of ' + singles.length + ' products in ' + categoryLabel(state.filter);
    els.results.innerHTML = '<strong>' + escapeHTML(text) + '</strong>';
    if (announce) els.results.setAttribute('data-announce', String(Date.now()));
  }

  function renderBundle() {
    var bundle = state.products.filter(function (p) { return p.isBundle; })[0];
    if (!bundle || !Array.isArray(bundle.includesSlugs)) { els['bundle-list'].innerHTML = ''; return; }
    els['bundle-list'].innerHTML = bundle.includesSlugs.map(function (slug) {
      var p = state.bySlug[slug];
      if (!p) return '';
      return '<li class="bundle__item"><a href="#product/' + encodeURIComponent(p.slug) + '">' + ICON.check +
        '<span class="bundle__item-name">' + escapeHTML(p.title) + '</span>' +
        '<span class="bundle__item-price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function renderFooter() {
    var list = els['footer-products'] && els['footer-products'].querySelector('ul');
    if (!list) return;
    list.innerHTML = state.products.map(function (p) {
      return '<li><a href="#product/' + encodeURIComponent(p.slug) + '">' + escapeHTML(p.title) +
        ' <span class="footer__price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function pendingStateHTML() {
    return '<div class="checkout-pending" role="status" data-checkout-state="pending">' +
      '<span class="checkout-pending__icon" aria-hidden="true">' + ICON.warn + '</span>' +
      '<div><strong>Checkout link not configured yet</strong>' +
      '<span>This product is not available to purchase yet, so no payment can be taken. Please check back soon.</span></div>' +
    '</div>';
  }

  function buyAreaHTML(p, checkout) {
    if (checkout.configured) {
      return '<a class="btn btn--dark btn--lg btn--block" data-buy data-slug="' + escapeHTML(p.slug) + '" href="' + escapeHTML(checkout.href) + '" target="_blank" rel="noopener noreferrer">Buy now — ' + escapeHTML(price(p.price)) + ' ' + ICON.arrowRight + '</a>';
    }
    return pendingStateHTML();
  }

  function modalHTML(p) {
    var isBundle = !!p.isBundle;
    var checkout = checkoutStateFor(p.slug);
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var wasPrice = (typeof p.compareAt === 'number' && p.compareAt > p.price) ? p.compareAt : null;
    var save = wasPrice ? wasPrice - p.price : 0;
    var savePct = wasPrice ? Math.round((save / wasPrice) * 100) : 0;
    var bundle = state.products.filter(function (x) { return x.isBundle; })[0];

    var html = '';

    html += '<div class="modal__bar">' +
      '<p class="modal__crumb">Solo Desk Kit <span aria-hidden="true">/</span> <span>' + escapeHTML(isBundle ? 'Bundle' : categoryLabel(p.category)) + '</span></p>' +
      '<button type="button" class="modal__close" data-close aria-label="Close product details">' + ICON.close + '<span>Close</span><kbd>Esc</kbd></button>' +
    '</div>';

    html += '<div class="modal__grid">';

    /* ---------- Left column: cover, file facts, deliverables, contents ---------- */
    html += '<div class="modal__aside">';
    html += '<figure class="modal__cover" data-fallback="' + escapeHTML(p.title) + '"><img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" decoding="async"></figure>';

    html += '<section aria-labelledby="modal-files-title">' +
      '<h3 class="modal__block-title" id="modal-files-title">File details</h3>' +
      '<dl class="filefacts">' +
        '<div><dt>Format</dt><dd>' + escapeHTML(p.formatLong || p.format) + '</dd></div>' +
        '<div><dt>File size</dt><dd>' + escapeHTML(p.fileSize || '') + '</dd></div>' +
        '<div><dt>' + (isBundle ? 'Files in bundle' : 'Deliverable') + '</dt><dd>' + p.deliverables.length + (p.deliverables.length === 1 ? ' file' : ' files') + '</dd></div>' +
        '<div><dt>Delivery</dt><dd>Digital download</dd></div>' +
      '</dl>' +
    '</section>';

    html += '<section aria-labelledby="modal-paths-title">' +
      '<h3 class="modal__block-title" id="modal-paths-title">' + (isBundle ? 'Deliverable paths (all 7 files)' : 'Deliverable path') + '</h3>' +
      '<ul class="pathlist">' + p.deliverables.map(function (path, index) {
        var badge = p.deliverables.length > 1 ? '<span class="pathlist__badge" aria-hidden="true">' + (index + 1) + '</span>' : '';
        return '<li>' + badge + '<code>' + escapeHTML(path) + '</code></li>';
      }).join('') + '</ul>' +
      '<p class="pathnote">File location relative to the storefront folder (' + escapeHTML(state.store.name) + '/).</p>' +
    '</section>';

    if (p.contentsLabel && Array.isArray(p.contents) && p.contents.length > 0) {
      html += '<section aria-labelledby="modal-contents-title">' +
        '<h3 class="modal__block-title" id="modal-contents-title">' + escapeHTML(p.contentsLabel) + '</h3>' +
        '<ul class="contentslist">' + p.contents.map(function (item) {
          return '<li><strong>' + escapeHTML(item.name) + '</strong><span>' + escapeHTML(item.detail) + '</span></li>';
        }).join('') + '</ul>' +
      '</section>';
    }
    html += '</div>';

    /* ---------- Right column: title, description, included, buy box ---------- */
    html += '<div class="modal__main">';

    html += '<div class="modal__kicker">' +
      (p.badge ? '<span class="pill pill--amber">' + escapeHTML(p.badge) + '</span>' : '') +
      '<span class="pill pill--accent">' + escapeHTML(isBundle ? 'All 7 products' : categoryLabel(p.category)) + '</span>' +
      '<span class="pill">' + escapeHTML(p.format) + '</span>' +
    '</div>';

    html += '<h2 class="modal__title" id="modal-title">' + escapeHTML(p.title) + '</h2>';
    html += '<p class="modal__lede">' + escapeHTML(p.subtitle) + '</p>';

    html += '<div class="modal__desc">' + (p.description || []).map(function (para) { return '<p>' + escapeHTML(para) + '</p>'; }).join('') + '</div>';

    if (Array.isArray(p.facts) && p.facts.length > 0) {
      html += '<ul class="factrow" aria-label="At a glance">' + p.facts.map(function (fact) { return '<li class="fact">' + escapeHTML(fact) + '</li>'; }).join('') + '</ul>';
    }

    if (p.bestFor) {
      html += '<p class="bestfor"><strong>Who it is for</strong>' + escapeHTML(p.bestFor) + '</p>';
    }

    html += '<section class="modal__section" aria-labelledby="modal-includes-title">' +
      '<h3 class="modal__h3" id="modal-includes-title">What is included</h3>' +
      '<ul class="checklist">' + (p.includes || []).map(function (item) { return '<li>' + escapeHTML(item) + '</li>'; }).join('') + '</ul>' +
    '</section>';

    if (isBundle && Array.isArray(p.includesSlugs) && p.includesSlugs.length > 0) {
      html += '<section class="modal__section" aria-labelledby="modal-routine-title">' +
        '<h3 class="modal__h3" id="modal-routine-title">Open any product in the bundle</h3>' +
        '<div class="routine">' + p.includesSlugs.map(function (slug) {
          var item = state.bySlug[slug];
          if (!item) return '';
          return '<a href="#product/' + encodeURIComponent(item.slug) + '" data-switch-product="' + escapeHTML(item.slug) + '">' +
            '<img src="' + escapeHTML(item.cover) + '" alt="" width="1280" height="720" loading="lazy" decoding="async">' +
            '<span><b>' + escapeHTML(item.title) + '</b><small>' + escapeHTML(item.format) + ' · ' + escapeHTML(price(item.price)) + '</small></span></a>';
        }).join('') + '</div>' +
      '</section>';
    }

    if (p.licenseNote) {
      html += '<p class="bestfor"><strong>Licence</strong>' + escapeHTML(p.licenseNote.replace(/^Licence:\s*/i, '')) + '</p>';
    }

    /* Buy box */
    html += '<div class="buybox" data-buybox data-slug="' + escapeHTML(p.slug) + '">';
    html += '<div class="buybox__row">' +
      '<p class="buybox__price"><strong>' + escapeHTML(price(p.price)) + '</strong>' +
        (wasPrice ? '<span class="was">Separately <s>' + escapeHTML(price(wasPrice)) + '</s></span>' : '') +
      '</p>' +
      (wasPrice ? '<span class="buybox__save">Save ' + escapeHTML(price(save)) + ' · ' + savePct + '%</span>' : '') +
    '</div>';
    html += '<div data-buy-area>' + buyAreaHTML(p, checkout) + '</div>';
    if (checkout.configured) {
      html += '<p class="buybox__note">Checkout opens in a new tab and is handled by the payment provider. One-time payment in ' + escapeHTML(state.store.currency) + '.</p>' +
        '<ul class="buybox__trust" role="list"><li>Instant digital download</li><li>One-time payment</li><li>No subscription</li></ul>';
    } else {
      html += '<p class="buybox__note">One-time payment in ' + escapeHTML(state.store.currency) + ' when available. No subscription.</p>';
    }
    if (!isBundle && bundle) {
      html += '<p class="buybox__link" style="margin-top:14px">Or get this and the other six products in the ' +
        '<button type="button" class="buybox__inline-link" data-open-bundle="' + escapeHTML(bundle.slug) + '">Everything Bundle — ' + escapeHTML(price(bundle.price)) + '</button>.</p>';
    }
    html += '</div>';

    html += '</div>'; /* /modal__main */
    html += '</div>'; /* /modal__grid */
    return html;
  }

  function renderModal(slug) {
    var p = state.bySlug[slug];
    if (!p) return false;
    state.activeSlug = slug;
    els['modal-panel'].innerHTML = modalHTML(p);
    els['modal-panel'].setAttribute('style', '--accent:' + safeColor(p.accent, '#141714') + ';--accent-soft:' + safeColor(p.accentSoft, '#ece8de'));
    els.dialog.setAttribute('aria-label', p.title + ' — product details');
    return true;
  }

  /* --------------------------- Modal open / close --------------------------- */

  function slugFromHash(hash) {
    var match = /^#product\/([^/?#]+)\/?$/.exec(hash || '');
    if (!match) return null;
    var slug = match[1];
    try { slug = decodeURIComponent(slug); } catch (err) { /* keep raw */ }
    return Object.prototype.hasOwnProperty.call(state.bySlug, slug) ? slug : null;
  }

  function writeHash(hash) {
    try {
      history.pushState(null, '', hash);
    } catch (err) {
      location.hash = hash; /* older file:// environments */
    }
  }

  function clearHash() {
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (err) {
      location.hash = '';
    }
  }

  function openProduct(slug, options) {
    options = options || {};
    var p = state.bySlug[slug];
    if (!p || !els.dialog) return;

    var wasOpen = els.dialog.open;
    if (!renderModal(slug)) return;

    if (!els.dialog.open) {
      if (typeof els.dialog.showModal === 'function') els.dialog.showModal();
      else els.dialog.setAttribute('open', '');
      document.documentElement.classList.add('modal-open');
    }
    if (options.pushHistory !== false) writeHash('#product/' + encodeURIComponent(slug));

    if (wasOpen) {
      var closeBtn = els.dialog.querySelector('[data-close]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    els.dialog.scrollTop = 0;
  }

  function closeModal() {
    if (!els.dialog.open) return;
    if (typeof els.dialog.close === 'function') els.dialog.close();
    else { els.dialog.removeAttribute('open'); onDialogClosed(); }
  }

  function onDialogClosed() {
    state.activeSlug = null;
    document.documentElement.classList.remove('modal-open');
    if (slugFromHash(location.hash) !== null) clearHash();
  }

  function routeFromHash() {
    var slug = slugFromHash(location.hash);
    if (slug) {
      if (!els.dialog.open || state.activeSlug !== slug) openProduct(slug, { pushHistory: false });
    } else if (els.dialog.open) {
      closeModal();
    }
  }

  /* ------------------------------ Event wiring ------------------------------ */

  /* ---------- Cover image fallback: keeps cards tidy if a cover file fails to load ---------- */
  function markCoverMissing(img) {
    if (!img || img.tagName !== 'IMG' || img.getAttribute('data-missing') === 'true') return;
    if (!img.closest('.card__media, .modal__cover, .bundle__cover, .hero__shot')) return;
    img.setAttribute('data-missing', 'true');
    img.style.display = 'none';
    var holder = img.parentElement;
    if (holder && holder.matches('.card__media, .modal__cover, .bundle__cover')) {
      holder.classList.add('is-missing');
      if (!holder.getAttribute('data-fallback')) holder.setAttribute('data-fallback', img.getAttribute('alt') || 'Cover image');
    }
  }

  function scanBrokenCovers() {
    Array.prototype.forEach.call(document.images, function (img) {
      if (img.getAttribute('loading') === 'lazy') return;
      if (img.complete && img.naturalWidth === 0 && (img.getAttribute('src') || '').length > 0) markCoverMissing(img);
    });
  }

  document.addEventListener('error', function (ev) { markCoverMissing(ev.target); }, true);

  function wireEvents() {
    // Category filter chips (rendered by renderFilters, so delegate on the container).
    els.filters.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('.chip') : null;
      if (!chip) return;
      applyFilter(chip.getAttribute('data-filter'), true);
    });

    // Header shadow once the page scrolls.
    var onScroll = function () {
      els.header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Modal: close button, bundle shortcut, clicking the backdrop, native cancel (Esc).
    els.dialog.addEventListener('click', function (event) {
      var target = event.target;
      if (target.closest && target.closest('[data-close]')) { closeModal(); return; }
      var bundleBtn = target.closest ? target.closest('[data-open-bundle]') : null;
      if (bundleBtn) { openProduct(bundleBtn.getAttribute('data-open-bundle')); return; }
      if (target === els.dialog) closeModal(); // backdrop click (content sits inside .modal__panel)
    });
    els.dialog.addEventListener('close', onDialogClosed);
    els.dialog.addEventListener('cancel', function () {
      // Native Esc handling closes the dialog; the 'close' event then clears the hash.
    });

    // Back / forward buttons and in-page #product/<slug> links.
    window.addEventListener('hashchange', routeFromHash);
    window.addEventListener('popstate', routeFromHash);
  }

  /* ---------------------------------- Boot ---------------------------------- */

  async function init() {
    els.header = document.getElementById('site-header');
    els.filters = document.getElementById('filters');
    els.results = document.getElementById('results');
    els.grid = document.getElementById('product-grid');
    els['grid-fallback'] = document.getElementById('grid-fallback');
    els['bundle-list'] = document.getElementById('bundle-list');
    els['footer-products'] = document.getElementById('footer-products');
    els.dialog = document.getElementById('product-dialog');
    els['modal-panel'] = document.getElementById('modal-panel');

    if (!els.grid || !els.filters || !els.results || !els.dialog) return;

    wireEvents();
    scanBrokenCovers();

    var data = await loadData();
    applyData(data);
    EMBEDDED_FALLBACK = data.sources.products === 'embedded copy' && data.sources.links === 'embedded copy';

    renderFilters();
    renderGrid();
    applyFilter('all', false);
    renderBundle();
    renderFooter();
    routeFromHash();

    document.documentElement.setAttribute('data-store-ready', 'true');
    document.documentElement.setAttribute('data-products-source', data.sources.products);
    document.documentElement.setAttribute('data-links-source', data.sources.links);

    // Small read-only handle for debugging and automated checks.
    window.__storefront = {
      get sources() { return Object.assign({}, state.sources); },
      get products() { return state.products; },
      get filter() { return state.filter; },
      get activeSlug() { return state.activeSlug; },
      checkoutStateFor: checkoutStateFor,
      openProduct: openProduct,
      closeModal: closeModal
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
