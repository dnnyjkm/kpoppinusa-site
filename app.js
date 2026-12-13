/* Kpoppin USA: store, cart, Shopify checkout, Daily Pull, and page behavior */
(function () {
  const C = window.KPOPPIN;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem('kp_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('kp_' + k, JSON.stringify(v)); } catch {} }
  };
  const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: C.currency }).format(n);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shopifyOn = !!(C.shopify.domain && C.shopify.storefrontToken);

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400);
  }

  /* ---------- basic page ---------- */
  $('#yr').textContent = new Date().getFullYear();
  const mb = $('#menuBtn'), nl = $('#navLinks');
  mb.addEventListener('click', () => { const o = nl.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  $$('a', nl).forEach(a => a.addEventListener('click', () => nl.classList.remove('open')));

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
  const observeReveal = root => $$('.reveal:not(.in)', root).forEach(el => io.observe(el));
  observeReveal(document);

  /* ---------- open now ---------- */
  (function () {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
    const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, H = C.store.hours, [o, c] = H[d];
    const open = h >= o && h < c, b = $('#openBadge');
    const fmt = x => ((x % 12) || 12) + (x >= 12 ? ' PM' : ' AM');
    b.classList.toggle('yes', open);
    $('span', b).textContent = open ? `Open now · until ${fmt(c)}` : `Closed now · opens ${fmt(H[h < o ? d : (d + 1) % 7][0])}`;
    $$('#hours tr').forEach(tr => { if (tr.dataset.d.split(',').includes(String(d))) tr.classList.add('today'); });
    if (C.store.phone) $('#callBtn').href = 'tel:' + C.store.phone; else $('#callBtn').remove();
  })();

  /* ---------- countdown ---------- */
  (function () {
    const target = new Date(C.nextDrop.date).getTime();
    $('#dropTitle').textContent = C.nextDrop.title;
    $('#dropNote').textContent = C.nextDrop.note;
    const els = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
    const pad = n => String(n).padStart(2, '0');
    function tick() {
      let ms = Math.max(0, target - Date.now());
      if (ms === 0) { $('#dropLabel').textContent = 'Live now'; }
      const d = Math.floor(ms / 864e5); ms -= d * 864e5;
      const h = Math.floor(ms / 36e5); ms -= h * 36e5;
      const m = Math.floor(ms / 6e4); ms -= m * 6e4;
      els.d.textContent = pad(d); els.h.textContent = pad(h); els.m.textContent = pad(m); els.s.textContent = pad(Math.floor(ms / 1e3));
    }
    tick(); setInterval(tick, 1000);
  })();

  /* =====================================================================
     PRODUCT ART (demo catalog only: real Shopify products use photos)
     ===================================================================== */
  function productArt(p) {
    const h = p.hue ?? 300, a = `hsl(${h} 90% 62%)`, b = `hsl(${(h + 40) % 360} 80% 38%)`, id = 'g' + p.id;
    const bg = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
      <radialGradient id="${id}r"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="400" fill="#1a1030"/><circle cx="320" cy="70" r="190" fill="url(#${id}r)"/>`;
    const shapes = {
      albums: `<g transform="rotate(-8 200 200)"><circle cx="250" cy="200" r="105" fill="#d9d4ff"/><circle cx="250" cy="200" r="100" fill="url(#${id})" opacity=".35"/><circle cx="250" cy="200" r="18" fill="#1a1030"/>
               <rect x="85" y="95" width="210" height="210" rx="10" fill="url(#${id})"/><text x="105" y="280" font-family="Unbounded" font-weight="900" font-size="34" fill="#fff">VOL.1</text>
               <text x="105" y="135" font-family="DM Sans" font-weight="700" font-size="13" fill="#fff" opacity=".8" letter-spacing="3">MINI ALBUM</text></g>`,
      photocards: `<g transform="rotate(-12 200 200)"><rect x="95" y="90" width="130" height="200" rx="12" fill="#fff" opacity=".9"/></g>
               <g transform="rotate(8 200 200)"><rect x="170" y="100" width="130" height="200" rx="12" fill="url(#${id})"/><text x="235" y="215" text-anchor="middle" font-family="Noto Sans KR" font-weight="700" font-size="44" fill="#fff">최애</text></g>`,
      lightsticks: `<circle cx="200" cy="140" r="78" fill="url(#${id})"/><circle cx="200" cy="140" r="96" fill="none" stroke="${a}" stroke-opacity=".4" stroke-width="10"/>
               <rect x="186" y="210" width="28" height="150" rx="14" fill="#efeaff"/><rect x="180" y="208" width="40" height="18" rx="6" fill="#cfc6f0"/>`,
      anime: `<ellipse cx="200" cy="330" rx="110" ry="22" fill="#000" opacity=".3"/><rect x="150" y="200" width="100" height="125" rx="40" fill="url(#${id})"/>
               <circle cx="200" cy="150" r="70" fill="#ffe6d6"/><path d="M130 140 Q200 50 270 140 Q250 95 200 95 Q150 95 130 140Z" fill="${b}"/>
               <circle cx="176" cy="160" r="9" fill="#1a1030"/><circle cx="224" cy="160" r="9" fill="#1a1030"/><path d="M80 90l8 16 16 8-16 8-8 16-8-16-16-8 16-8z" fill="#c6ff3d"/>`,
      apparel: `<path d="M140 90 L95 115 L70 175 L110 190 L120 165 L120 320 L280 320 L280 165 L290 190 L330 175 L305 115 L260 90 Q200 125 140 90Z" fill="url(#${id})"/>
               <text x="200" y="220" text-anchor="middle" font-family="Unbounded" font-weight="900" font-size="26" fill="#fff">KPOPPIN</text>`,
      snacks: `<ellipse cx="200" cy="330" rx="120" ry="20" fill="#000" opacity=".3"/>
               <path d="M110 140 L290 140 L270 320 L130 320 Z" fill="url(#${id})"/><rect x="100" y="120" width="200" height="30" rx="8" fill="#fff"/>
               <text x="200" y="245" text-anchor="middle" font-family="Noto Sans KR" font-weight="700" font-size="52" fill="#fff">간식</text>
               <rect x="265" y="170" width="70" height="150" rx="14" fill="#efeaff"/><rect x="265" y="200" width="70" height="60" fill="${a}"/><circle cx="300" cy="182" r="6" fill="#cfc6f0"/>`
    };
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${esc(p.title)}">${bg}${shapes[p.category] || shapes.albums}</svg>`;
  }
  const media = p => p.image ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy">` : productArt(p);

  /* =====================================================================
     SHOPIFY STOREFRONT API
     ===================================================================== */
  async function sf(query, variables = {}) {
    const r = await fetch(`https://${C.shopify.domain}/api/${C.shopify.apiVersion}/graphql.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': C.shopify.storefrontToken },
      body: JSON.stringify({ query, variables })
    });
    const j = await r.json();
    if (!r.ok || j.errors) throw new Error(JSON.stringify(j.errors || r.status));
    return j.data;
  }
  const CAT_MAP = [['album', 'albums'], ['photocard', 'photocards'], ['card', 'photocards'], ['binder', 'photocards'], ['lightstick', 'lightsticks'],
    ['anime', 'anime'], ['figure', 'anime'], ['keychain', 'anime'], ['plush', 'anime'], ['shirt', 'apparel'], ['tee', 'apparel'], ['apparel', 'apparel'], ['hoodie', 'apparel'], ['tote', 'apparel'],
    ['snack', 'snacks'], ['food', 'snacks'], ['drink', 'snacks'], ['ramen', 'snacks'], ['noodle', 'snacks'], ['candy', 'snacks']];
  const toCat = (type, tags) => { const s = (type + ' ' + tags.join(' ')).toLowerCase(); return (CAT_MAP.find(([k]) => s.includes(k)) || [, 'other'])[1]; };

  async function loadShopify() {
    const data = await sf(`query($n:Int!){ products(first:$n, sortKey:BEST_SELLING){ nodes{
      id title handle description productType tags availableForSale
      featuredImage{ url(transform:{maxWidth:800}) altText }
      variants(first:50){ nodes{ id title availableForSale price{ amount } } } } } }`, { n: C.shopify.productsToLoad });
    return data.products.nodes.map(n => {
      const tags = n.tags.map(t => t.toLowerCase());
      const v = n.variants.nodes;
      return {
        id: n.id, title: n.title, desc: n.description, category: toCat(n.productType, tags),
        image: n.featuredImage?.url, imageAlt: n.featuredImage?.altText,
        price: Math.min(...v.map(x => +x.price.amount)),
        badge: !n.availableForSale ? 'Sold out' : tags.includes('pre-order') || tags.includes('preorder') ? 'Pre-order' : tags.includes('new') ? 'New' : tags.includes('exclusive') ? 'Exclusive' : '',
        variants: v.map(x => ({ id: x.id, title: x.title === 'Default Title' ? 'Standard' : x.title, price: +x.price.amount, available: x.availableForSale }))
      };
    });
  }
  function loadDemo() {
    return C.demoProducts.map(p => ({ ...p, variants: p.variants.map((t, i) => ({ id: `${p.id}-${i}`, title: t, price: p.price, available: true })) }));
  }

  /* =====================================================================
     SHOP GRID
     ===================================================================== */
  let products = [], filter = 'all', query = '', sort = 'featured';
  const grid = $('#grid');
  const CAT_LABEL = { albums: 'Albums', photocards: 'Photocards', lightsticks: 'Lightsticks', anime: 'Anime', apparel: 'Kpoppin Merch', snacks: 'Snacks & Drinks', other: 'More' };

  function render() {
    let list = products.filter(p => (filter === 'all' || p.category === filter) && (!query || (p.title + ' ' + (p.desc || '')).toLowerCase().includes(query)));
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (!list.length) { grid.innerHTML = `<div class="empty">Nothing matches that yet. Ask us in store, we might have it in the back.</div>`; return; }
    grid.innerHTML = list.map(p => {
      const bc = /pre/i.test(p.badge) ? 'pre' : /low|sold/i.test(p.badge) ? 'low' : '';
      const soldOut = !p.variants.some(v => v.available);
      return `<article class="product reveal" data-id="${esc(p.id)}">
        <div class="media" data-open>${p.badge ? `<span class="badge ${bc}">${esc(p.badge)}</span>` : ''}${media(p)}</div>
        <div class="body"><span class="cat">${CAT_LABEL[p.category] || 'More'}</span><h3 data-open>${esc(p.title)}</h3>
          <div class="row"><span class="price">${p.variants.length > 1 && new Set(p.variants.map(v => v.price)).size > 1 ? 'From ' : ''}${money(p.price)}</span>
          <button class="add" aria-label="Add ${esc(p.title)} to cart" ${soldOut ? 'disabled' : ''} data-add>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg></button></div></div></article>`;
    }).join('');
    observeReveal(grid);
  }
  grid.addEventListener('click', e => {
    const card = e.target.closest('.product'); if (!card) return;
    const p = products.find(x => x.id === card.dataset.id);
    if (e.target.closest('[data-add]')) {
      if (p.variants.length > 1) return openModal(p);
      addToCart(p, p.variants[0], 1);
      const btn = e.target.closest('[data-add]'); btn.classList.add('done');
      btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>';
      setTimeout(() => { btn.classList.remove('done'); btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg>'; }, 1400);
    } else if (e.target.closest('[data-open]')) openModal(p);
  });
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $$('.chip').forEach(x => x.setAttribute('aria-pressed', 'false')); c.setAttribute('aria-pressed', 'true');
    filter = c.dataset.cat; render();
  }));
  $('#search').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); render(); });
  $('#sort').addEventListener('change', e => { sort = e.target.value; render(); });
  // category links elsewhere on the page (e.g. hero CTA)
  $$('[data-shop-cat]').forEach(a => a.addEventListener('click', () => { const c = $(`.chip[data-cat="${a.dataset.shopCat}"]`); c && c.click(); }));

  (async function init() {
    grid.innerHTML = Array(8).fill('<div class="skeleton"></div>').join('');
    if (shopifyOn) {
      try { products = await loadShopify(); $('#demoNote').remove(); }
      catch (err) { console.error('Shopify load failed', err); products = loadDemo(); $('#demoNote').innerHTML = '<b>Could not reach Shopify.</b> Check the domain and Storefront token in config.js. Showing the demo catalog.'; }
    } else products = loadDemo();
    render();
  })();

  /* =====================================================================
     QUICK VIEW MODAL
     ===================================================================== */
  const modal = $('#modal'), overlay = $('#overlay');
  let mState = null;
  function openModal(p) {
    const first = p.variants.find(v => v.available) || p.variants[0];
    mState = { p, v: first, q: 1 };
    $('.m-media', modal).innerHTML = media(p);
    $('#mCat').textContent = CAT_LABEL[p.category] || '';
    $('#mTitle').textContent = p.title;
    $('#mDesc').textContent = p.desc || '';
    $('#mVariants').innerHTML = p.variants.length > 1 ? p.variants.map((v, i) => `<button data-i="${i}" ${v.available ? '' : 'disabled'} aria-pressed="${v === first}">${esc(v.title)}</button>`).join('') : '';
    $('#mVarLabel').hidden = p.variants.length <= 1;
    syncModal();
    modal.classList.add('show'); overlay.classList.add('show'); document.body.classList.add('lock');
    $('.close-x', modal).focus();
  }
  function syncModal() { $('#mPrice').textContent = money(mState.v.price); $('#mQty').textContent = mState.q; $('#mAdd').disabled = !mState.v.available; }
  $('#mVariants').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    mState.v = mState.p.variants[+b.dataset.i];
    $$('#mVariants button').forEach(x => x.setAttribute('aria-pressed', x === b)); syncModal();
  });
  $('#mMinus').onclick = () => { mState.q = Math.max(1, mState.q - 1); syncModal(); };
  $('#mPlus').onclick = () => { mState.q = Math.min(20, mState.q + 1); syncModal(); };
  $('#mAdd').onclick = () => { addToCart(mState.p, mState.v, mState.q); closeAll(); openCart(); };

  /* =====================================================================
     CART
     ===================================================================== */
  let cart = store.get('cart', []);
  const drawer = $('#cart');
  function saveCart() { store.set('cart', cart); renderCart(); }
  function addToCart(p, v, q) {
    const line = cart.find(l => l.variantId === v.id);
    if (line) line.qty += q;
    else cart.push({ variantId: v.id, productId: p.id, title: p.title, variant: v.title, price: v.price, qty: q, image: p.image || null, hue: p.hue, category: p.category });
    saveCart();
    const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    toast(`Added to cart: ${p.title}`);
  }
  function renderCart() {
    const count = cart.reduce((s, l) => s + l.qty, 0), sub = cart.reduce((s, l) => s + l.qty * l.price, 0);
    const cc = $('#cartCount'); cc.textContent = count; cc.classList.toggle('show', count > 0);
    const left = C.freeShippingThreshold - sub;
    $('#shipMsg').innerHTML = left > 0 ? `You're <b>${money(left)}</b> away from free shipping` : `<b style="color:var(--lime)">You unlocked free shipping!</b>`;
    $('#shipBar').style.width = Math.min(100, sub / C.freeShippingThreshold * 100) + '%';
    $('#subtotal').textContent = money(sub);
    $('#checkout').disabled = !cart.length;
    $('#lines').innerHTML = cart.length ? cart.map((l, i) => `<div class="line">
        <div class="thumb">${l.image ? `<img src="${esc(l.image)}" alt="">` : productArt({ id: 'c' + i, hue: l.hue, category: l.category, title: l.title })}</div>
        <div><h4>${esc(l.title)}</h4><small>${esc(l.variant)}</small><div style="margin-top:8px" class="qty"><button data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${i}" aria-label="Increase">+</button></div></div>
        <div class="right"><span class="price" style="font-size:.95rem">${money(l.price * l.qty)}</span><button class="rm" data-rm="${i}">Remove</button></div></div>`).join('')
      : `<div class="cart-empty"><div class="big">🛍️</div><p>Your cart is empty.<br>Go find your bias.</p></div>`;
  }
  $('#lines').addEventListener('click', e => {
    const t = e.target;
    if (t.dataset.inc) cart[+t.dataset.inc].qty++;
    else if (t.dataset.dec) { const l = cart[+t.dataset.dec]; l.qty--; if (!l.qty) cart.splice(+t.dataset.dec, 1); }
    else if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
    else return;
    saveCart();
  });
  function openCart() { drawer.classList.add('show'); overlay.classList.add('show'); document.body.classList.add('lock'); }
  function closeAll() { [drawer, modal, overlay].forEach(x => x.classList.remove('show')); document.body.classList.remove('lock'); }
  $('#cartBtn').onclick = openCart;
  $$('[data-close]').forEach(b => b.onclick = closeAll);
  overlay.onclick = closeAll;
  addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  $('#checkout').onclick = async () => {
    const btn = $('#checkout');
    if (!shopifyOn) { toast('Demo mode: connect Shopify in config.js to enable checkout'); return; }
    btn.disabled = true; btn.textContent = 'Heading to secure checkout…';
    try {
      const d = await sf(`mutation($lines:[CartLineInput!]!){ cartCreate(input:{lines:$lines}){ cart{ checkoutUrl } userErrors{ message } } }`,
        { lines: cart.map(l => ({ merchandiseId: l.variantId, quantity: l.qty })) });
      const res = d.cartCreate;
      if (res.userErrors.length) throw new Error(res.userErrors.map(x => x.message).join(', '));
      location.href = res.cart.checkoutUrl;
    } catch (err) {
      console.error(err); toast('Checkout hit a snag. Some items may have sold out.');
      btn.disabled = false; btn.textContent = 'Checkout';
    }
  };
  renderCart();

  /* =====================================================================
     DAILY PULL + BINDER
     ===================================================================== */
  const SET = [
    { n: 'Neon Sand Lake', g: '빛', r: 'Common', h: 330 }, { n: 'Trade Night', g: '교환', r: 'Common', h: 85 },
    { n: 'Random Play', g: '춤', r: 'Common', h: 195 }, { n: 'Fan Chant', g: '응원', r: 'Common', h: 265 },
    { n: 'Unboxing Day', g: '개봉', r: 'Common', h: 20 }, { n: 'Binder Boss', g: '수집', r: 'Common', h: 160 },
    { n: 'Bias Wrecker', g: '최애', r: 'Rare', h: 300 }, { n: 'Anime Arc', g: 'アニメ', r: 'Rare', h: 45 },
    { n: 'Lightstick Hero', g: '빛봉', r: 'Rare', h: 220 }, { n: 'Comeback Season', g: '컴백', r: 'Holo', h: 345 },
    { n: 'Encore', g: '앵콜', r: 'Holo', h: 250 }, { n: 'Orlando Legend', g: '전설', r: 'Legend', h: 75 }
  ];
  const WEIGHT = { Common: 10, Rare: 5, Holo: 2.2, Legend: 0.8 };
  const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  let P = store.get('pull', { owned: {}, last: null, streak: 0, total: 0 });

  function cardArt(c, idx) {
    const holo = c.r === 'Holo' || c.r === 'Legend';
    return `<div class="pc-art ${holo ? 'holo' : ''}" style="background:linear-gradient(155deg,hsl(${c.h} 95% 68%),hsl(${(c.h + 50) % 360} 80% 38%))">
      <div class="t"><span>KPOPPIN</span><span>${String(idx + 1).padStart(2, '0')}/12</span></div>
      <div class="glyph">${c.g}</div>
      <div><div class="nm">${c.n}</div><span class="rar">${c.r.toUpperCase()}</span></div></div>`;
  }
  function renderBinder(newIdx) {
    $('#binder').innerHTML = SET.map((c, i) => {
      const n = P.owned[i] || 0;
      return n ? `<div class="slot got ${i === newIdx ? 'new-pop' : ''}" title="${c.n}">${n > 1 ? `<span class="dupe">×${n}</span>` : ''}${cardArt(c, i)}</div>` : `<div class="slot">${String(i + 1).padStart(2, '0')}</div>`;
    }).join('');
    const got = Object.keys(P.owned).length;
    $('#stGot').textContent = `${got}/12`; $('#stStreak').textContent = P.streak; $('#stTotal').textContent = P.total;
    if (got === 12) { $('#reward').classList.add('show'); $('#rewardCode').textContent = C.binderReward.code; $('#rewardText').textContent = C.binderReward.text; }
  }
  function nextPullIn() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
    const mid = new Date(now); mid.setHours(24, 0, 0, 0);
    const ms = mid - now, h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    return `${h}h ${m}m`;
  }
  function syncPullUI() {
    const done = P.last === today(), btn = $('#pullBtn');
    btn.disabled = done;
    btn.textContent = done ? `Next pull in ${nextPullIn()}` : "Pull today's card";
    if (done && P.lastCard != null && !$('#pcard').classList.contains('flipped')) {
      $('#pcFront').innerHTML = cardArt(SET[P.lastCard], P.lastCard); $('#pcard').classList.add('flipped');
      $('#pullMsg').textContent = `Today's pull: ${SET[P.lastCard].n}. Come back tomorrow!`;
    }
  }
  function pull() {
    if (P.last === today()) return;
    const total = SET.reduce((s, c) => s + WEIGHT[c.r], 0);
    let r = Math.random() * total, idx = 0;
    for (; idx < SET.length; idx++) { r -= WEIGHT[SET[idx].r]; if (r <= 0) break; }
    idx = Math.min(idx, SET.length - 1);
    const y = new Date(new Date(today() + 'T12:00:00').getTime() - 864e5).toISOString().slice(0, 10);
    P.streak = P.last === y ? P.streak + 1 : 1;
    const isNew = !P.owned[idx];
    P.owned[idx] = (P.owned[idx] || 0) + 1; P.last = today(); P.lastCard = idx; P.total++;
    store.set('pull', P);

    const card = $('#pcard'); card.classList.remove('flipped'); card.classList.add('shake');
    $('#pullBtn').disabled = true;
    setTimeout(() => {
      card.classList.remove('shake');
      $('.inner', card).style.transform = '';
      $('#pcFront').innerHTML = cardArt(SET[idx], idx);
      card.classList.add('flipped');
      const c = SET[idx];
      $('#pullMsg').innerHTML = isNew ? `New card! <span style="color:var(--lime)">${c.n}</span> (${c.r})` : `Duplicate: ${c.n}. Bring it to Trade Night!`;
      if (c.r !== 'Common') confetti();
      renderBinder(isNew ? idx : -1); syncPullUI();
    }, 650);
  }
  $('#pullBtn').onclick = pull;
  $('#pcard').onclick = () => { if (P.last !== today()) pull(); };
  // holographic tilt
  $('#pcard').addEventListener('pointermove', e => {
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const inner = $('.inner', e.currentTarget), flipped = e.currentTarget.classList.contains('flipped');
    inner.style.transform = `rotateY(${(flipped ? 180 : 0) + (x - .5) * (flipped ? -22 : 22)}deg) rotateX(${(.5 - y) * 18}deg)`;
    $$('.holo', e.currentTarget).forEach(h => { h.style.setProperty('--hx', x * 100 + '%'); h.style.setProperty('--hy', y * 100 + '%'); });
  });
  $('#pcard').addEventListener('pointerleave', e => { $('.inner', e.currentTarget).style.transform = ''; });
  $('#shareBtn').onclick = async () => {
    const got = Object.keys(P.owned).length, text = `I've collected ${got}/12 Kpoppin cards! Pull yours daily at Kpoppin USA ✦`;
    try { if (navigator.share) await navigator.share({ text, url: location.href }); else { await navigator.clipboard.writeText(text + ' ' + location.href); toast('Copied! Paste it anywhere.'); } } catch {}
  };
  renderBinder(-1); syncPullUI(); setInterval(syncPullUI, 60000);

  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = document.createElement('canvas'); cv.className = 'confetti'; document.body.appendChild(cv);
    const ctx = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight;
    const cols = ['#ff2e88', '#7b5cff', '#c6ff3d', '#3dd6ff', '#fff'];
    const ps = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight / 2, vx: (Math.random() - .5) * 18, vy: Math.random() * -16 - 4, s: Math.random() * 8 + 4, c: cols[Math.random() * 5 | 0], r: Math.random() * 6, vr: (Math.random() - .5) * .3 }));
    let f = 0;
    (function loop() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(p => { p.vy += .45; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); });
      if (++f < 120) requestAnimationFrame(loop); else cv.remove();
    })();
  }

  /* ---------- newsletter ---------- */
  $('#newsForm').addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target, msg = $('#newsMsg');
    if (!C.newsletterEndpoint) { msg.textContent = "You're on the list! (Demo mode: connect an email service in config.js.)"; f.reset(); return; }
    msg.textContent = 'Joining…';
    try { const r = await fetch(C.newsletterEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) }); if (!r.ok) throw 0; f.reset(); msg.textContent = "You're on the list! Watch your inbox for drops ✦"; }
    catch { msg.textContent = 'Something went wrong. Try again or DM us on Instagram.'; }
  });
})();
