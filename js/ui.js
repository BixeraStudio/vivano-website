/* ==========================================================================
   VIVANO GRILL — Shared Chrome (Header, Mobile Nav, Footer, Cart Drawer,
   Customisation Modal, Toasts, Animations, Dish Card Renderer)
   ========================================================================== */
(function (global) {
  'use strict';

  var S = global.VivanoStore;

  function getCurrentPageFile() {
    var path = (global.location.pathname || '').split('/').pop();
    return path || 'index.html';
  }

  var BRAND_SVG =
    '<svg class="brand-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
    '<rect x="2" y="2" width="44" height="44" rx="12" fill="#8B1E24" stroke="#D6AD65" stroke-width="2"/>' +
    '<rect x="7" y="7" width="34" height="34" rx="8" stroke="#D6AD65" stroke-opacity="0.4" stroke-width="1"/>' +
    '<path d="M16 15L24 34L32 15" stroke="#FFF7ED" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M24 10C26.5 13 26.5 16 24 18.5C21.5 16 21.5 13 24 10Z" fill="#D6AD65"/>' +
    '</svg>';

  var NAV_LINKS = [
    { href: 'index.html', label: 'Home' },
    { href: 'menu.html', label: 'Menu' },
    { href: 'order.html', label: 'Order' },
    { href: 'reservations.html', label: 'Reservations' },
    { href: 'about.html', label: 'About' },
    { href: 'gallery.html', label: 'Gallery' },
    { href: 'contact.html', label: 'Contact' }
  ];

  function renderHeader() {
    var host = document.getElementById('site-header');
    if (!host) return;
    var current = getCurrentPageFile();

    var desktopLinks = NAV_LINKS.map(function (l) {
      var active = current === l.href ? ' class="active"' : '';
      return '<a href="' + l.href + '"' + active + '>' + l.label + '</a>';
    }).join('');

    var drawerLinks = NAV_LINKS.concat([
      { href: 'cart.html', label: 'Shopping Cart' },
      { href: 'order-tracking.html', label: 'Order Tracking' },
      { href: 'account.html', label: 'My Account' },
      { href: 'faq.html', label: 'FAQ' },
      { href: 'admin.html', label: 'Admin Dashboard' }
    ]).map(function (l) {
      var active = current === l.href ? ' class="active"' : '';
      return '<a href="' + l.href + '"' + active + '><span>' + l.label + '</span><span>&rsaquo;</span></a>';
    }).join('');

    host.className = 'site-header';
    host.innerHTML =
      '<div class="container header-inner">' +
        '<a href="index.html" class="brand-link" aria-label="Vivano Grill Home">' +
          BRAND_SVG +
          '<span class="brand-text">' +
            '<span class="brand-name">VIVANO GRILL</span>' +
            '<span class="brand-sub">Shibpur · Howrah</span>' +
          '</span>' +
        '</a>' +
        '<nav class="desktop-nav" aria-label="Primary Navigation">' + desktopLinks + '</nav>' +
        '<div class="header-actions">' +
          '<a href="reservations.html" class="btn btn-outline btn-sm header-cta-desktop">Book a Table</a>' +
          '<a href="order.html" class="btn btn-primary btn-sm header-cta-desktop">Order Now</a>' +
          '<a href="account.html" class="icon-btn" aria-label="My Account" title="My Account">' +
            '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
          '</a>' +
          '<button type="button" class="icon-btn" id="open-cart-drawer" aria-label="Open Shopping Cart">' +
            '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
            '<span class="cart-badge empty" data-cart-badge>0</span>' +
          '</button>' +
          '<button type="button" class="icon-btn hamburger-btn" id="open-mobile-menu" aria-label="Open Navigation Menu" aria-expanded="false">' +
            '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';

    // Mobile drawer
    var drawer = document.getElementById('mobile-drawer');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'mobile-drawer';
      drawer.className = 'mobile-drawer';
      document.body.appendChild(drawer);
    }
    drawer.innerHTML =
      '<div class="mobile-drawer-backdrop" id="close-mobile-backdrop"></div>' +
      '<aside class="mobile-drawer-panel" aria-label="Mobile Menu">' +
        '<div class="flex-between">' +
          '<span class="brand-name">VIVANO GRILL</span>' +
          '<button type="button" class="icon-btn" id="close-mobile-menu" aria-label="Close Menu">&times;</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
          '<a href="order.html" class="btn btn-primary btn-sm">Order Now</a>' +
          '<a href="reservations.html" class="btn btn-gold btn-sm">Book Table</a>' +
        '</div>' +
        '<nav class="mobile-drawer-links">' + drawerLinks + '</nav>' +
        '<div class="notice text-sm">' +
          '<strong>Shibpur, Howrah</strong><br>' +
          'Open · Closes 10:30 PM<br>' +
          '<a href="tel:+917439844855" class="text-gold">Call +91 7439844855</a>' +
        '</div>' +
      '</aside>';

    document.getElementById('open-mobile-menu').addEventListener('click', function () {
      drawer.classList.add('open');
      this.setAttribute('aria-expanded', 'true');
    });
    document.getElementById('close-mobile-menu').addEventListener('click', closeDrawer);
    document.getElementById('close-mobile-backdrop').addEventListener('click', closeDrawer);

    function closeDrawer() {
      drawer.classList.remove('open');
      var btn = document.getElementById('open-mobile-menu');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }

    document.getElementById('open-cart-drawer').addEventListener('click', openCartDrawer);
  }

  function renderMobileBottomNav() {
    var existing = document.getElementById('mobile-bottom-nav');
    if (existing) return;
    var current = getCurrentPageFile();
    var nav = document.createElement('nav');
    nav.id = 'mobile-bottom-nav';
    nav.className = 'mobile-bottom-nav';
    nav.setAttribute('aria-label', 'Mobile Quick Navigation');
    nav.innerHTML =
      '<a href="index.html" class="' + (current === 'index.html' ? 'active' : '') + '">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>' +
        '<span>Home</span>' +
      '</a>' +
      '<a href="menu.html" class="' + (current === 'menu.html' ? 'active' : '') + '">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' +
        '<span>Menu</span>' +
      '</a>' +
      '<a href="order.html" class="' + (current === 'order.html' ? 'active' : '') + '">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>' +
        '<span>Order</span>' +
      '</a>' +
      '<a href="reservations.html" class="' + (current === 'reservations.html' ? 'active' : '') + '">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' +
        '<span>Book</span>' +
      '</a>' +
      '<a href="cart.html" class="' + (current === 'cart.html' ? 'active' : '') + '">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
        '<span class="nav-dot-badge empty" data-cart-badge>0</span>' +
        '<span>Cart</span>' +
      '</a>';
    document.body.appendChild(nav);
  }

  function renderFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;
    var cfg = S.getConfig();
    host.className = 'site-footer';
    host.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">' +
              BRAND_SVG +
              '<div><div class="brand-name">VIVANO GRILL</div><div class="brand-sub">Shibpur · Howrah</div></div>' +
            '</div>' +
            '<p class="text-sm">' + S.escapeHtml(cfg.tagline) + '</p>' +
            '<p class="text-sm">' + S.escapeHtml(cfg.address) + '</p>' +
            '<p class="text-sm"><strong>Hours:</strong> ' + S.escapeHtml(cfg.openingHoursDisplay) + '</p>' +
          '</div>' +
          '<div>' +
            '<h3 class="footer-heading">Explore</h3>' +
            '<ul class="footer-links">' +
              '<li><a href="index.html">Home</a></li>' +
              '<li><a href="menu.html">Full Digital Menu</a></li>' +
              '<li><a href="about.html">About Vivano Grill</a></li>' +
              '<li><a href="gallery.html">Photo Gallery</a></li>' +
              '<li><a href="faq.html">Frequently Asked Questions</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="footer-heading">Dine &amp; Order</h3>' +
            '<ul class="footer-links">' +
              '<li><a href="order.html">Online Ordering</a></li>' +
              '<li><a href="cart.html">Shopping Cart</a></li>' +
              '<li><a href="reservations.html">Table Reservations</a></li>' +
              '<li><a href="order-tracking.html">Order Tracking</a></li>' +
              '<li><a href="account.html">My Account</a></li>' +
              '<li><a href="admin.html">Admin Dashboard</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="footer-heading">Connect &amp; Delivery</h3>' +
            '<ul class="footer-links">' +
              '<li><a href="tel:' + S.escapeHtml(cfg.phoneTel) + '">Call: ' + S.escapeHtml(cfg.phone) + '</a></li>' +
              '<li><a href="contact.html">Contact &amp; Directions</a></li>' +
              '<li><a href="' + S.escapeHtml(cfg.SWIGGY_RESTAURANT_URL) + '" target="_blank" rel="noopener noreferrer">Order on Swiggy</a></li>' +
              '<li><a href="' + S.escapeHtml(cfg.ZOMATO_RESTAURANT_URL) + '" target="_blank" rel="noopener noreferrer">Order on Zomato</a></li>' +
              '<li><a href="' + S.escapeHtml(cfg.FACEBOOK_URL) + '" target="_blank" rel="noopener noreferrer">Facebook Page</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>&copy; ' + new Date().getFullYear() + ' Vivano Grill, Shibpur, Howrah. All rights reserved.</span>' +
          '<div style="display:flex;gap:16px;flex-wrap:wrap;">' +
            '<a href="privacy.html">Privacy Policy</a>' +
            '<a href="terms.html">Terms &amp; Conditions</a>' +
            '<a href="refund-policy.html">Refund &amp; Cancellation</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* ---------------- CART DRAWER ---------------- */
  function ensureCartDrawer() {
    var el = document.getElementById('cart-drawer');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'cart-drawer';
    el.className = 'drawer-overlay';
    el.innerHTML =
      '<div class="cart-drawer-panel" role="dialog" aria-label="Shopping Cart">' +
        '<div class="cart-drawer-header flex-between">' +
          '<div><h3 style="margin:0;">Your Order Bag</h3><span class="text-sm text-muted" id="drawer-count-label">0 items</span></div>' +
          '<button type="button" class="icon-btn" id="close-cart-drawer" aria-label="Close Cart">&times;</button>' +
        '</div>' +
        '<div class="cart-drawer-body" id="drawer-cart-items"></div>' +
        '<div class="cart-drawer-footer">' +
          '<div class="flex-between mb-2"><span>Subtotal</span><strong id="drawer-subtotal">₹0</strong></div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
            '<a href="cart.html" class="btn btn-outline btn-sm">View Cart</a>' +
            '<a href="checkout.html" class="btn btn-primary btn-sm">Checkout</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (e) {
      if (e.target === el) closeCartDrawer();
    });
    document.getElementById('close-cart-drawer').addEventListener('click', closeCartDrawer);
    return el;
  }

  function openCartDrawer() {
    var el = ensureCartDrawer();
    renderCartDrawerBody();
    el.classList.add('open');
  }

  function closeCartDrawer() {
    var el = document.getElementById('cart-drawer');
    if (el) el.classList.remove('open');
  }

  function renderCartDrawerBody() {
    var body = document.getElementById('drawer-cart-items');
    if (!body) return;
    var items = S.getHydratedCart();
    var count = S.getCartCount();
    var countEl = document.getElementById('drawer-count-label');
    if (countEl) countEl.textContent = count + (count === 1 ? ' item' : ' items');

    var subtotal = items.reduce(function (s, x) { return s + x.lineTotal; }, 0);
    var subEl = document.getElementById('drawer-subtotal');
    if (subEl) subEl.textContent = S.formatINR(subtotal);

    if (!items.length) {
      body.innerHTML =
        '<div class="notice" style="margin-top:20px;text-align:center;">' +
          '<p style="margin:0 0 12px;">Your cart is empty.</p>' +
          '<a href="menu.html" class="btn btn-primary btn-sm">Explore Menu</a>' +
        '</div>';
      return;
    }

    body.innerHTML = items.map(function (it) {
      return '<div class="card" style="padding:12px;">' +
        '<div class="flex-between" style="align-items:flex-start;">' +
          '<div style="min-width:0;flex:1;">' +
            '<strong>' + S.escapeHtml(it.name) + '</strong>' +
            (it.variant ? '<div class="text-sm text-gold">' + S.escapeHtml(it.variant) + '</div>' : '') +
            (it.notes ? '<div class="text-sm text-muted">Note: ' + S.escapeHtml(it.notes) + '</div>' : '') +
            '<div class="text-sm text-muted mt-1">' + S.formatINR(it.price) + ' each</div>' +
          '</div>' +
          '<button type="button" class="icon-btn" data-drawer-remove="' + S.escapeHtml(it.lineId) + '" aria-label="Remove item" style="width:36px;height:36px;">&times;</button>' +
        '</div>' +
        '<div class="flex-between mt-2">' +
          '<div class="qty-control">' +
            '<button type="button" data-drawer-dec="' + S.escapeHtml(it.lineId) + '" aria-label="Decrease quantity">&minus;</button>' +
            '<span>' + it.qty + '</span>' +
            '<button type="button" data-drawer-inc="' + S.escapeHtml(it.lineId) + '" aria-label="Increase quantity">+</button>' +
          '</div>' +
          '<strong>' + S.formatINR(it.lineTotal) + '</strong>' +
        '</div>' +
      '</div>';
    }).join('');

    body.querySelectorAll('[data-drawer-dec]').forEach(function (btn) {
      btn.addEventListener('click', function () { S.updateCartQty(this.dataset.drawerDec, -1); });
    });
    body.querySelectorAll('[data-drawer-inc]').forEach(function (btn) {
      btn.addEventListener('click', function () { S.updateCartQty(this.dataset.drawerInc, 1); });
    });
    body.querySelectorAll('[data-drawer-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () { S.removeFromCart(this.dataset.drawerRemove); });
    });
  }

  function syncCartBadges() {
    var count = S.getCartCount();
    document.querySelectorAll('[data-cart-badge]').forEach(function (badge) {
      badge.textContent = String(count);
      badge.classList.toggle('empty', count === 0);
    });
    renderCartDrawerBody();
  }

  /* ---------------- CUSTOMIZE MODAL ---------------- */
  function openCustomizeModal(itemId) {
    var menu = S.getMenu();
    var item = menu.find(function (m) { return m.id === itemId; });
    if (!item) return;

    var overlay = document.getElementById('customize-modal');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'customize-modal';
      overlay.className = 'modal-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) overlay.classList.remove('open');
      });
    }

    var variantsHtml = '';
    if (Array.isArray(item.variants) && item.variants.length) {
      variantsHtml =
        '<div class="field">' +
          '<label for="cust-variant">Choose Preparation / Flavour</label>' +
          '<select id="cust-variant" class="select">' +
            item.variants.map(function (v) {
              return '<option value="' + S.escapeHtml(v) + '">' + S.escapeHtml(v) + '</option>';
            }).join('') +
          '</select>' +
        '</div>';
    }

    overlay.innerHTML =
      '<div class="modal-card" role="dialog" aria-label="Customise Dish">' +
        '<div class="flex-between mb-2">' +
          '<h3 style="margin:0;">' + S.escapeHtml(item.name) + '</h3>' +
          '<button type="button" class="icon-btn" id="close-cust-modal" aria-label="Close">&times;</button>' +
        '</div>' +
        '<p class="text-sm text-muted">' + S.escapeHtml(item.description) + '</p>' +
        '<div class="form-grid mt-2">' +
          variantsHtml +
          '<div class="field">' +
            '<label for="cust-spice">Spice / Cooking Preference (Optional)</label>' +
            '<select id="cust-spice" class="select">' +
              '<option value="">Standard Kitchen Preparation</option>' +
              '<option value="Less Spicy">Less Spicy</option>' +
              '<option value="Medium Spicy">Medium Spicy</option>' +
              '<option value="Extra Spicy">Extra Spicy</option>' +
            '</select>' +
          '</div>' +
          '<div class="field">' +
            '<label for="cust-notes">Special Instructions (Optional)</label>' +
            '<textarea id="cust-notes" class="textarea" placeholder="E.g. No onion/garlic where possible, extra mint chutney..."></textarea>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-block" id="confirm-cust-add">Add to Cart · ' + S.formatINR(item.price) + (item.startingFrom ? '+' : '') + '</button>' +
        '</div>' +
      '</div>';

    overlay.classList.add('open');
    document.getElementById('close-cust-modal').addEventListener('click', function () {
      overlay.classList.remove('open');
    });
    document.getElementById('confirm-cust-add').addEventListener('click', function () {
      var vEl = document.getElementById('cust-variant');
      var sEl = document.getElementById('cust-spice');
      var nEl = document.getElementById('cust-notes');
      var variant = vEl ? vEl.value : '';
      var notesParts = [];
      if (sEl && sEl.value) notesParts.push(sEl.value);
      if (nEl && nEl.value.trim()) notesParts.push(nEl.value.trim());
      S.addToCart(item.id, 1, variant, notesParts.join(' · '));
      overlay.classList.remove('open');
      showToast(item.name + ' added to cart');
    });
  }

  /* ---------------- TOAST ---------------- */
  function showToast(message) {
    var box = document.getElementById('toast-container');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toast-container';
      box.className = 'toast-container';
      document.body.appendChild(box);
    }
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    box.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 3200);
  }

  /* ---------------- DISH CARD RENDERER ---------------- */
  function dietLabelHtml(diet) {
    if (diet === 'veg') {
      return '<span class="diet-badge diet-veg"><span class="diet-dot"></span>Veg</span>';
    }
    if (diet === 'egg') {
      return '<span class="diet-badge diet-egg"><span class="diet-dot"></span>Egg</span>';
    }
    return '<span class="diet-badge diet-nonveg"><span class="diet-dot"></span>Non-Veg</span>';
  }

  function renderDishCard(item) {
    var priceText = S.formatINR(item.price) + (item.startingFrom ? '+' : '');
    var priceSub = item.startingFrom ? '<small>Starting from</small>' : (item.portion ? '<small>' + S.escapeHtml(item.portion) + '</small>' : '');
    var rightBadge = !item.available
      ? '<span class="tag-badge unavailable">Unavailable</span>'
      : (item.popular ? '<span class="tag-badge">Popular</span>' : '');

    var actionBtn = !item.available
      ? '<button type="button" class="btn btn-outline btn-sm" disabled style="opacity:0.55;cursor:not-allowed;">Unavailable</button>'
      : (item.customizable
        ? '<button type="button" class="btn btn-primary btn-sm" data-customize-item="' + S.escapeHtml(item.id) + '">Customise &amp; Add</button>'
        : '<button type="button" class="btn btn-primary btn-sm" data-add-item="' + S.escapeHtml(item.id) + '">Add +</button>');

    return '<article class="dish-card reveal">' +
      '<a href="product.html?id=' + encodeURIComponent(item.id) + '" class="dish-media">' +
        '<img src="' + S.escapeHtml(item.image) + '" alt="' + S.escapeHtml(item.name) + ' at Vivano Grill Shibpur" loading="lazy">' +
        '<div class="dish-badges">' + dietLabelHtml(item.diet) + rightBadge + '</div>' +
      '</a>' +
      '<div class="dish-body">' +
        '<span class="dish-category-label">' + S.escapeHtml(item.category) + '</span>' +
        '<h3 class="dish-title"><a href="product.html?id=' + encodeURIComponent(item.id) + '">' + S.escapeHtml(item.name) + '</a></h3>' +
        '<p class="dish-desc">' + S.escapeHtml(item.description) + '</p>' +
        '<div class="dish-footer">' +
          '<div class="dish-price">' + priceText + priceSub + '</div>' +
          actionBtn +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function bindDishCardEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-add-item]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = this.dataset.addItem;
        if (S.addToCart(id, 1)) {
          var found = S.getMenu().find(function (m) { return m.id === id; });
          showToast((found ? found.name : 'Dish') + ' added to cart');
        }
      });
    });
    container.querySelectorAll('[data-customize-item]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openCustomizeModal(this.dataset.customizeItem);
      });
    });
  }

  /* ---------------- REVEAL OBSERVER (NON-BLOCKING) ---------------- */
  function initRevealObserver() {
    if (!('IntersectionObserver' in global)) return;
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.body.classList.add('anim-enabled');
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < global.innerHeight) {
        el.classList.add('is-visible');
      } else {
        obs.observe(el);
      }
    });
  }

  function initChrome() {
    renderHeader();
    renderMobileBottomNav();
    renderFooter();
    syncCartBadges();
    initRevealObserver();
    global.addEventListener('vivano:cart-changed', syncCartBadges);
  }

  global.VivanoUI = {
    initChrome: initChrome,
    renderDishCard: renderDishCard,
    bindDishCardEvents: bindDishCardEvents,
    openCustomizeModal: openCustomizeModal,
    openCartDrawer: openCartDrawer,
    showToast: showToast,
    initRevealObserver: initRevealObserver,
    dietLabelHtml: dietLabelHtml
  };
})(window);
