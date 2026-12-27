(function () {
  var key = 'seninum-store-v1';
  var read = function () { try { var saved = JSON.parse(localStorage.getItem(key) || '{}'); ['cart', 'wishlist'].forEach(function (list) { if (Array.isArray(saved[list])) saved[list] = saved[list].filter(function (item) { return !/washed twill dad cap/i.test(item.name || '') && item.id !== '06-washed-twill-dad-cap'; }); }); return saved; } catch (_) { return {}; } };
  var write = function (state) { localStorage.setItem(key, JSON.stringify(state)); };
  var state = read();
  var page = location.pathname;
  var quantity = function (items) { return (items || []).reduce(function (n, item) { return n + (item.qty || 1); }, 0); };
  var sync = function () {
    state = read();
    document.querySelectorAll('#bag-count').forEach(function (el) { el.textContent = String(quantity(state.cart)); });
    document.querySelectorAll('#wishlist-count').forEach(function (el) { el.textContent = String((state.wishlist || []).length); });
  };
  var updateNavigation = function () {
    var routes = [
      { label: 'Home', href: '/', key: 'home' },
      { label: 'About Us', href: '/about-us', key: 'about-us' },
      { label: 'Collection', href: '/collections', key: 'collections' },
      { label: 'Contact', href: '/contact', key: 'contact' }
    ];
    var active = new URLSearchParams(location.search).get('active') || '';
    if (!active) {
      var current = location.pathname;
      if (current.indexOf('seninum_home')>= 0 || current === '/') active = 'home';
      else if (current.indexOf('seninum_about')>= 0) active = 'about-us';
      else if (current.indexOf('seninum_collections')>= 0) active = 'collections';
      else if (current.indexOf('seninum_faq')>= 0) active = 'faq';
      else if (current.indexOf('seninum_contact')>= 0) active = 'contact';
    }
    var desktop = document.querySelector('nav[aria-label="Primary"]');
    if (desktop) desktop.innerHTML = routes.map(function (item) {
      var selected = item.key === active;
      return '<a href="' + item.href + '" target="_top"' + (selected ? ' aria-current="page"' : '') + ' class="font-body text-label-lg uppercase ' + (selected ? 'text-light-on-surface border-b border-light-primary' : 'text-light-on-surface-variant hover:text-light-on-surface') + ' pb-xs transition-colors duration-state-change">' + item.label + '</a>';
    }).join('');
    var mobile = document.getElementById('mobile-nav');
    if (mobile) mobile.innerHTML = routes.map(function (item) {
      var selected = item.key === active;
      return '<a href="' + item.href + '" target="_top"' + (selected ? ' aria-current="page"' : '') + ' class="font-body text-label-lg uppercase ' + (selected ? 'text-light-on-surface border-l-2 border-light-primary pl-sm' : 'text-light-on-surface-variant') + ' py-xs">' + item.label + '</a>';
    }).join('');
  };
  var styleProductCards = function (root) {
    (root || document).querySelectorAll('[data-component-type="card"], [data-wishlist-item]').forEach(function (card) {
      var title = card.querySelector('h2, h3');
      var category = title && title.parentElement.querySelector('p');
      var price = card.querySelector('span.tabular-nums');
      if (title) Object.assign(title.style, { fontFamily: 'inherit', fontSize: '20px', fontWeight: '500', color: '#292820', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' });
      if (category) Object.assign(category.style, { fontFamily: 'inherit', fontSize: '14px', fontWeight: '400', color: '#777166' });
      if (price) Object.assign(price.style, { fontFamily: 'inherit', fontSize: '16px', fontWeight: '600', color: '#292820', whiteSpace: 'nowrap' });
    });
  };
  var styleProductImageCorners = function (root) {
    (root || document).querySelectorAll('article[data-component-type="card"] img, [data-wishlist-item] img, [data-wishlist-card] img, [data-cart-item] img, #cart-items-list img, #main-product-img, [data-gallery-thumb] img').forEach(function (img) {
      img.style.borderRadius = '16px';
      if (img.parentElement) Object.assign(img.parentElement.style, { borderRadius: '16px', overflow: 'hidden' });
    });
  };
  var product = function (name, el) {
    var article = el && el.closest('article');
    var img = article && article.querySelector('img');
    if (!img) img = document.getElementById('main-product-img');
    return { id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name: name, price: 599, qty: 1,
      variant: name.indexOf('Twill')>= 0 ? 'Warm Ivory Â· One Size' : 'One Size',
      image: img ? img.src : '/designs/seninum_home/images/image_1.png' };
  };
  var add = function (name, el, qty) {
    state = read(); if (!Array.isArray(state.cart)) state.cart = [];
    var p = product(name, el), existing = state.cart.find(function (item) { return item.name === name; });
    if (existing) existing.qty += qty || 1; else { p.qty = qty || 1; state.cart.push(p); }
    write(state); if (el && el.classList) el.classList.add('is-cart-pressing'); setTimeout(sync, 20); setTimeout(function () { top.location.href = '/cart'; }, 200);
  };
  var saveWish = function (name, el, save) {
    state = read(); if (!Array.isArray(state.wishlist)) state.wishlist = [];
    var i = state.wishlist.findIndex(function (item) { return item.name === name; });
    if (save && i < 0) state.wishlist.push(product(name, el));
    if (!save && i>= 0) state.wishlist.splice(i, 1);
    write(state); setTimeout(function () { sync(); renderWishlist(); }, 20);
  };
  var money = function (n) { return 'â‚¹' + Number(n).toLocaleString('en-IN'); };
  function renderCart() {
    var list = document.getElementById('cart-items-list'); if (!list) return;
    state = read();
    if (!Array.isArray(state.cart)) {
      state.cart = Array.from(list.querySelectorAll('[data-cart-item]')).map(function (row) {
        return { id: row.dataset.itemId, name: row.dataset.itemName, variant: row.dataset.itemVariant,
          price: +row.dataset.itemPrice || 599, qty: +(row.querySelector('[data-qty-val]') || {}).textContent || 1,
          image: row.querySelector('img').src };
      }); write(state);
    }
    var template = list.querySelector('[data-cart-item]'); if (!template) return;
    list.innerHTML = '';
    state.cart.forEach(function (p) {
      var row = template.cloneNode(true);
      row.dataset.itemId = p.id; row.dataset.itemName = p.name; row.dataset.itemVariant = p.variant; row.dataset.itemPrice = p.price;
      row.querySelector('img').src = p.image; row.querySelector('img').alt = p.name;
      row.querySelectorAll('h2').forEach(function (el) { el.textContent = p.name; });
      var ps = row.querySelectorAll('p'); if (ps[0]) ps[0].textContent = p.variant; if (ps[1]) ps[1].textContent = money(p.price) + ' each';
      row.querySelector('[data-qty-val]').textContent = p.qty;
      row.querySelector('[data-line-total]').textContent = money(p.price * p.qty);
      list.appendChild(row);
    });
    styleProductImageCorners(list);
    var rows = state.cart, subtotal = rows.reduce(function (n, p) { return n + p.price * p.qty; }, 0), qty = quantity(rows);
    var shipping = rows.length ? (subtotal>= 1999 ? 0 : 99) : 0;
    var set = function (id, value) { var el = document.getElementById(id); if (el) el.textContent = value; };
    set('cart-header-count', qty + (qty === 1 ? ' item' : ' items')); set('summary-subtotal', money(subtotal));
    set('summary-shipping', rows.length ? (shipping ? money(shipping) : 'Complimentary') : 'â‚¹0'); set('summary-total', money(subtotal + shipping));
    var percent = Math.min(100, Math.round(subtotal / 1999 * 100)); set('shipping-progress-pct', percent + '%');
    var bar = document.getElementById('shipping-progress-bar'); if (bar) bar.style.width = percent + '%';
    set('shipping-progress-text', subtotal>= 1999 ? 'Complimentary express shipping unlocked.' : 'Add ' + money(1999 - subtotal) + ' more for complimentary express shipping.');
    var empty = document.getElementById('empty-cart-state'); if (empty) empty.hidden = rows.length> 0; list.hidden = !rows.length; sync();
  }
  function renderWishlist() {
    var grid = document.getElementById('wishlist-grid'); if (!grid) return;
    state = read(); var saved = state.wishlist || [];
    var template = grid.querySelector('[data-wishlist-item]');
    saved.forEach(function (item) {
      var exists = Array.from(grid.querySelectorAll('[data-wishlist-item]')).some(function (card) { return card.dataset.itemName === item.name; });
      if (!exists && template) {
        var card = template.cloneNode(true); card.dataset.itemName = item.name;
        card.querySelectorAll('h2').forEach(function (el) { el.textContent = item.name; });
        var img = card.querySelector('img'); if (img) { img.src = item.image; img.alt = item.name; }
        var detail = card.querySelector('p'); if (detail) detail.textContent = item.variant;
        var remove = card.querySelector('[data-remove-wishlist]'); if (remove) remove.setAttribute('aria-label', 'Remove ' + item.name + ' from wishlist');
        var addButton = card.querySelector('[data-wishlist-add-bag]'); if (addButton) addButton.setAttribute('data-wishlist-add-bag', item.name);
        card.querySelectorAll('a').forEach(function (link) { link.href = '/product'; link.target = '_top'; });
        grid.appendChild(card);
        styleProductCards(card);
        styleProductImageCorners(card);
      }
    });
    grid.querySelectorAll('[data-wishlist-item]').forEach(function (card) {
      card.hidden = !saved.some(function (item) { return item.name === card.dataset.itemName; });
    });
    var header = document.getElementById('wishlist-header-count'); if (header) header.textContent = saved.length + (saved.length === 1 ? ' saved item' : ' saved items');
    var empty = document.getElementById('empty-wishlist-state'); if (empty) empty.hidden = saved.length> 0;
    grid.hidden = saved.length === 0; var move = document.getElementById('move-all-to-bag-btn'); if (move) move.disabled = saved.length === 0;
    styleProductImageCorners(grid);
    sync();
  }
  function renderProfileWishlist() {
    var grid = document.getElementById('profile-wishlist-grid'); if (!grid) return;
    state = read(); var saved = state.wishlist || [], template = grid.querySelector('[data-wishlist-card]');
    saved.forEach(function (item) {
      var exists = Array.from(grid.querySelectorAll('[data-wishlist-card]')).some(function (card) { return card.dataset.itemName === item.name || (card.querySelector('h3') || {}).textContent === item.name; });
      if (!exists && template) {
        var card = template.cloneNode(true); card.dataset.itemName = item.name;
        var title = card.querySelector('h3'); if (title) title.textContent = item.name;
        var img = card.querySelector('img'); if (img) { img.src = item.image; img.alt = item.name; }
        var detail = card.querySelector('p'); if (detail) detail.textContent = item.variant;
        card.querySelectorAll('a').forEach(function (link) { link.href = '/product'; link.target = '_top'; });
        var remove = card.querySelector('[data-remove-wishlist]'); if (remove) remove.setAttribute('aria-label', 'Remove ' + item.name + ' from wishlist');
        var addButton = card.querySelector('[data-wishlist-to-bag]'); if (addButton) addButton.setAttribute('data-wishlist-to-bag', item.name);
        grid.appendChild(card);
      }
    });
    grid.querySelectorAll('[data-wishlist-card]').forEach(function (card) {
      var name = card.dataset.itemName || (card.querySelector('h3') || {}).textContent;
      card.dataset.itemName = name; card.hidden = !saved.some(function (item) { return item.name === name; });
    });
    var badge = document.getElementById('profile-wishlist-badge'); if (badge) badge.textContent = String(saved.length).padStart(2, '0');
    var count = document.getElementById('wishlist-section-count'); if (count) count.textContent = saved.length + (saved.length === 1 ? ' item' : ' items');
  }
  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('button, a'); if (!button) return;
    if (button.id === 'bag-btn') { event.preventDefault(); top.location.href = '/cart'; return; }
    var name = button.getAttribute('data-add-to-bag') || button.getAttribute('data-quick-add') ||
      button.getAttribute('data-wishlist-add-bag') || button.getAttribute('data-wishlist-to-bag');
    if (button.id === 'add-to-cart-btn') name = '01 Unstructured Twill';
    if (name) setTimeout(function () { add(name, button, button.id === 'add-to-cart-btn' ? +(document.getElementById('qty-value') || {}).textContent || 1 : 1); }, 0);
    if (button.matches('[data-wishlist-toggle], #wishlist-toggle-btn')) {
      var wishName = button.dataset.wishlistToggle || '01 Unstructured Twill';
      setTimeout(function () { saveWish(wishName, button, button.getAttribute('aria-pressed') === 'true'); }, 0);
    }
    if (button.hasAttribute('data-remove-wishlist')) {
      var card = button.closest('[data-wishlist-item], [data-wishlist-card]');
      if (card) setTimeout(function () { saveWish(card.dataset.itemName || (card.querySelector('h2, h3') || {}).textContent || '01 Unstructured Twill', card, false); renderProfileWishlist(); }, 0);
    }
    if (button.hasAttribute('data-move-wishlist')) {
      var row = button.closest('[data-cart-item]');
      if (row) setTimeout(function () {
        saveWish(row.dataset.itemName, row, true); state = read();
        state.cart = (state.cart || []).filter(function (item) { return item.name !== row.dataset.itemName; }); write(state); renderCart();
      }, 0);
    }
    if (button.hasAttribute('data-remove-item') || button.hasAttribute('data-qty-inc') || button.hasAttribute('data-qty-dec')) {
      setTimeout(function () {
        state = read();
        state.cart = Array.from(document.querySelectorAll('[data-cart-item]')).map(function (row) {
          return { id: row.dataset.itemId, name: row.dataset.itemName, variant: row.dataset.itemVariant,
            price: +row.dataset.itemPrice || 599, qty: +row.querySelector('[data-qty-val]').textContent, image: row.querySelector('img').src };
        });
        if (button.hasAttribute('data-remove-item')) state.cart = state.cart.filter(function (item) { return item.name !== button.closest('[data-cart-item]').dataset.itemName; });
        write(state); renderCart();
      }, 10);
    }
    if (button.id === 'move-all-to-bag-btn') {
      state = read(); (state.wishlist || []).forEach(function (item) {
        var existing = state.cart.find(function (cartItem) { return cartItem.name === item.name; });
        if (existing) existing.qty++; else state.cart.push(Object.assign({}, item, { qty: 1 }));
      }); write(state); setTimeout(sync, 20);
    }
  });
  if (page.indexOf('/seninum_cart/')>= 0) renderCart();
  else if (page.indexOf('/seninum_wishlist/')>= 0) {
    if (!Array.isArray(state.wishlist)) {
      state.wishlist = Array.from(document.querySelectorAll('[data-wishlist-item]')).map(function (card) { return product(card.dataset.itemName, card); }); write(state);
    } renderWishlist();
  } else {
    if (!Array.isArray(state.cart)) state.cart = [];
    if (!Array.isArray(state.wishlist)) { state.wishlist = [product('01 Unstructured Twill'), product('03 Fine-Wale Cord')]; write(state); }
    sync();
    document.querySelectorAll('[data-wishlist-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', state.wishlist.some(function (item) { return item.name === button.dataset.wishlistToggle; }) ? 'true' : 'false');
    });
    renderProfileWishlist();
  }
  document.querySelectorAll('button, a.button, a[data-component-type="button"], a[role="button"]').forEach(function (control) {
    control.querySelectorAll('.material-symbols-outlined').forEach(function (icon) {
      if (icon.textContent.trim() === 'arrow_forward') icon.classList.add('button-arrow');
    });
  });
  styleProductCards(document);
  styleProductImageCorners(document);
  var report = function () { try { parent.postMessage({ type: 'seninum-height', height: document.documentElement.scrollHeight }, '*'); } catch (_) {} };
  document.addEventListener("click", function (event) {
    var link = event.target.closest(".nav a, .mobile-nav a, .section-heading a.text-link");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.classList.contains("is-pressing")) return;
    event.preventDefault();
    var href = link.href;
    link.classList.add("is-pressing");
    setTimeout(function () {
      if (link.target === "_top" && window.top !== window) window.top.location.href = href;
      else window.location.href = href;
    }, 200);
  });
  var cartSection = document.querySelector('#cart-main > section.cart-page-grid');
  var cartSummary = cartSection && cartSection.querySelector('.cart-summary');
  if (cartSummary) cartSection.appendChild(cartSummary);
  updateNavigation();
  new ResizeObserver(report).observe(document.documentElement); setTimeout(report, 100); window.addEventListener('load', report);
})();
