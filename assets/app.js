/* Ansim Travel link hub — renderer */
(function () {
  'use strict';

  var D = window.ANSIM;
  if (!D) return;

  var lang = document.body.getAttribute('data-lang') || 'jp';
  var L = D.langs[lang];
  var U = D.ui[lang];
  if (!L || !U) return;

  document.documentElement.setAttribute('lang', U.htmlLang);
  document.documentElement.setAttribute('dir', U.dir || 'ltr');

  /* ---- partners ---------------------------------------------------------- */
  var PARTNERS = [
    [/klook\.com/, 'Klook'],
    [/kkday\.com/, 'KKday'],
    [/creatrip\.com/, 'Creatrip'],
    [/airalo\.tpk\.ro/, 'Airalo'],
    [/kiwitaxi\.tpk\.ro/, 'Kiwitaxi'],
    [/stay22\.com/, 'Stay22'],
    [/go\.bounce\.com/, 'Bounce'],
    [/radicalstorage\.tpk\.ro/, 'Radical Storage'],
    [/[?&]p=8919\b/, 'Welcome Pickups'],
    [/[?&]p=4439\b/, 'GetTransfer'],
    [/tp\.media/, 'Travelpayouts'],
    [/(?:jdoqocy|kqzyfj|tkqlhce)\.com|(?:dpbolvw|anrdoezrs)\.net/, 'Trip.com']
  ];
  function partnerName(u) {
    for (var i = 0; i < PARTNERS.length; i++) {
      if (PARTNERS[i][0].test(u)) return PARTNERS[i][1];
    }
    return '';
  }

  /* ---- item icons -------------------------------------------------------- */
  var ICON = {
    'st-seoul': '🏨', 'st-grandjosun': '🏨', 'kl-courtyard': '🏨', 'kl-signiel': '🏨', 'kl-fourseasons': '🏨',
    'kl-banyan': '🌿', 'kl-parkhyatt': '🏨', 'kl-shilla': '🏨',
    'kl-arex': '🚅', 'kl-korea-rail': '🚄', 'kl-tmoney': '🚇', 'kiwitaxi': '🚕', 'kiwitaxi-ar': '🚘',
    'airalo': '📱', 'airalo-ar': '📱',
    'kl-lotte-market': '🎄', 'kl-lotte-world': '🎡', 'kl-hyundai': '🎁',
    'kl-everland': '🐼', 'kl-everland-shuttle': '🚌', 'kl-hanriver': '🚢',
    'cr-hanok': '♨️', 'cr-seolha': '🌿', 'cr-sparex': '♨️', 'cr-hongdae-sauna': '🔥',
    'cr-hanbok': '👘', 'cr-spa15528': '♨️', 'cr-yacht11442': '⛵', 'cr-home': '🛍️',
    'kl-skycapsule': '🚃', 'kk-yacht': '⛵', 'kk-songdo': '🚡', 'cr-seouldal': '🎈',
    'kl-busanpass': '🎟️', 'kk-koreapass': '🎫',
    'bounce': '🧳', 'radical': '🧳',
    'kl-escort': '🛂', 'kl-muslim': '🚐', 'kl-temple': '🍽️',
    'tp-welcome': '🛬', 'tp-gettransfer': '🚙',
    'jp-hnd-pus-flight': '✈️',
    'jp-tripcom-hotel': '🏨', 'tw-tripcom-hotel': '🏨', 'en-tripcom-hotel': '🏨',
    'es-tripcom-hotel': '🏨', 'ar-tripcom-hotel': '🏨',
    'jp-tripcom-airport': '🚘', 'tw-tripcom-airport': '🚘', 'en-tripcom-airport': '🚘',
    'es-tripcom-airport': '🚘', 'ar-tripcom-airport': '🚘',
    'jp-tripcom-tour': '🎟️', 'tw-tripcom-tour': '🎟️', 'en-tripcom-tour': '🎟️',
    'es-tripcom-tour': '🎟️', 'ar-tripcom-tour': '🎟️'
  };

  /* ---- index every item once -------------------------------------------- */
  var INDEX = {};
  L.sections.forEach(function (sec) {
    sec.items.forEach(function (it) {
      INDEX[it.id] = { item: it, sec: sec };
    });
  });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function makeLink(it, sec, opts) {
    opts = opts || {};
    var a = document.createElement('a');
    a.className = opts.feat ? 'feat' : 'link';
    a.href = it.u;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    var name = partnerName(it.u);
    var ic = el('span', 'ic', ICON[it.id] || sec.icon || '•');
    var tx = el('span', 'tx');
    tx.appendChild(el('b', null, it.t));
    var sub = it.s || (opts.feat ? L.featuredSub && L.featuredSub[it.id] : '');
    if (sub) tx.appendChild(el('i', null, sub));

    a.appendChild(ic);
    a.appendChild(tx);

    if (opts.feat) {
      a.appendChild(el('span', 'go'));
      a.setAttribute('aria-label', it.t + (name ? ' (' + name + ', PR)' : ''));
    } else if (name) {
      var chip = el('span', 'pchip', name);
      chip.title = 'PR';
      a.appendChild(chip);
      a.setAttribute('aria-label', it.t + (sub ? ' — ' + sub : '') + ' (' + name + ', PR)');
    } else {
      a.setAttribute('aria-label', it.t);
    }
    return a;
  }

  /* ---- featured ---------------------------------------------------------- */
  var featWrap = document.getElementById('featured');
  var featBox = document.getElementById('featured-list');
  if (featWrap && featBox && L.featured && L.featured.length) {
    var t = el('h2', 'sectitle');
    t.appendChild(document.createTextNode('🔥 ' + U.featured));
    featWrap.insertBefore(t, featBox);
    L.featured.forEach(function (id) {
      var ref = INDEX[id];
      if (!ref) return;
      featBox.appendChild(makeLink(ref.item, ref.sec, { feat: true }));
    });
  }

  /* ---- tabs + sections --------------------------------------------------- */
  var tabs = document.getElementById('tabs');
  var secWrap = document.getElementById('sections');
  var state = { cat: 'all' };
  var openState = {};

  function sectionEl(sec) {
    var d = document.createElement('details');
    d.className = 'sec';
    d.dataset.key = sec.key;
    d.open = false;

    var sum = document.createElement('summary');
    var ic = el('span', 'ic', sec.icon);
    var label = el('span', 'lbl', sec.label);
    var cnt = el('span', 'cnt', String(sec.items.length));
    var chev = el('span', 'chev');
    sum.appendChild(ic);
    sum.appendChild(label);
    sum.appendChild(cnt);
    sum.appendChild(chev);
    d.appendChild(sum);

    var rows = el('div', 'rows');
    sec.items.forEach(function (it) { rows.appendChild(makeLink(it, sec)); });
    d.appendChild(rows);

    d.addEventListener('toggle', function () {
      if (state.cat === 'all') openState[sec.key] = d.open;
    });
    return d;
  }

  L.sections.forEach(function (sec) {
    if (!sec.items.length) return;
    secWrap.appendChild(sectionEl(sec));
  });

  if (tabs) {
    function tab(key, label, count) {
      var b = el('button', 'tab');
      b.type = 'button';
      b.dataset.cat = key;
      b.appendChild(document.createTextNode(label));
      if (count != null) b.appendChild(el('span', 'n', String(count)));
      b.addEventListener('click', function () { apply(key, true); });
      return b;
    }
    var total = L.sections.reduce(function (n, s) { return n + s.items.length; }, 0);
    tabs.appendChild(tab('all', U.all, total));
    L.sections.forEach(function (sec) {
      if (!sec.items.length) return;
      tabs.appendChild(tab(sec.key, sec.label, sec.items.length));
    });

    var hint = document.querySelector('.hint');
    if (hint) hint.textContent = U.hint;
  }

  function apply(cat, scroll) {
    state.cat = cat;
    if (!secWrap) return;
    var nodes = secWrap.querySelectorAll('details.sec');
    var firstOpen = true;

    Array.prototype.forEach.call(nodes, function (d) {
      var key = d.dataset.key;
      var match = cat === 'all' || key === cat;
      d.hidden = !match;
      if (!match) return;

      if (cat === 'all') {
        var saved = openState.hasOwnProperty(key) ? openState[key] : firstOpen;
        d.open = !!saved;
        firstOpen = false;
      } else {
        d.open = true;
      }
    });

    var feats = document.getElementById('featured');
    if (feats) feats.hidden = cat !== 'all';

    Array.prototype.forEach.call(tabs ? tabs.querySelectorAll('.tab') : [], function (b) {
      var on = b.dataset.cat === cat;
      b.classList.toggle('on', on);
      if (on && scroll) {
        var r = b.getBoundingClientRect();
        if (r.left < 0 || r.right > window.innerWidth) {
          b.scrollIntoView({ inline: 'center', block: 'nearest' });
        }
      }
    });

    if (scroll && cat !== 'all') {
      var top = secWrap.getBoundingClientRect().top + window.pageYOffset - (tabs ? tabs.offsetHeight : 0) - 6;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  apply('all', false);

  /* ---- back to top ------------------------------------------------------- */
  var top = document.getElementById('totop');
  if (top) {
    top.setAttribute('aria-label', U.top);
    top.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', function () {
      top.classList.toggle('show', window.scrollY > 520);
    }, { passive: true });
  }

  /* ---- footer strings ---------------------------------------------------- */
  var prTitle = document.getElementById('pr-title');
  var prText = document.getElementById('pr-text');
  if (prTitle) prTitle.textContent = U.prTitle;
  if (prText) prText.textContent = U.pr;
})();
