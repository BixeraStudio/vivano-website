/* ==========================================================================
   VIVANO GRILL — Public Page Controllers
   (Home, Menu, Product Details, About, Gallery, Contact, FAQ)
   ========================================================================== */
(function (global) {
  'use strict';

  var S = global.VivanoStore;
  var UI = global.VivanoUI;
  var D = global.VivanoData;

  function renderDeliveryBand(targetId) {
    var el = document.getElementById(targetId);
    if (!el) return;
    var cfg = S.getConfig();
    el.innerHTML =
      '<div class="card" style="background:linear-gradient(135deg,#242424,#1a1515);border-color:rgba(214,173,101,0.38);">' +
        '<div class="grid grid-2" style="align-items:center;">' +
          '<div>' +
            '<span class="eyebrow">Order Online · Shibpur, Howrah</span>' +
            '<h2 class="section-title mt-1">Order Direct or via Trusted Partners</h2>' +
            '<p class="section-subtitle">Order directly on our website for dine-in pickup or local delivery requests, or use our official Swiggy and Zomato listings. External partner orders are processed and fulfilled directly on Swiggy or Zomato.</p>' +
          '</div>' +
          '<div style="display:grid;gap:10px;">' +
            '<a href="order.html" class="btn btn-primary btn-block">Order Directly from Vivano Grill</a>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
              '<a href="' + S.escapeHtml(cfg.SWIGGY_RESTAURANT_URL) + '" target="_blank" rel="noopener noreferrer" class="btn btn-swiggy">Order on Swiggy</a>' +
              '<a href="' + S.escapeHtml(cfg.ZOMATO_ORDER_URL || cfg.ZOMATO_RESTAURANT_URL) + '" target="_blank" rel="noopener noreferrer" class="btn btn-zomato">Order on Zomato</a>' +
            '</div>' +
            '<p class="text-sm text-muted" style="margin:0;">Note: Swiggy &amp; Zomato buttons open our verified external restaurant pages on their platforms.</p>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderReviewsSection(ratingsTargetId, listTargetId, formId) {
    var cfg = S.getConfig();
    var rEl = document.getElementById(ratingsTargetId);
    if (rEl) {
      rEl.innerHTML = cfg.ratings.map(function (r) {
        return '<a href="' + S.escapeHtml(r.url) + '" target="_blank" rel="noopener noreferrer" class="card" style="display:flex;flex-direction:column;gap:8px;transition:transform 0.2s;">' +
          '<div class="flex-between">' +
            '<strong class="text-gold">' + S.escapeHtml(r.platform) + '</strong>' +
            '<span class="status-chip">' + S.escapeHtml(r.score) + ' / ' + S.escapeHtml(r.outOf) + ' ★</span>' +
          '</div>' +
          '<div style="font-size:0.9rem;font-weight:600;">Based on ' + S.escapeHtml(r.countText) + '</div>' +
          '<p class="text-sm text-muted" style="margin:0;">' + S.escapeHtml(r.note) + '</p>' +
          '<span class="text-sm text-gold">View on ' + S.escapeHtml(r.platform) + ' &rsaquo;</span>' +
        '</a>';
      }).join('');
    }

    var listEl = document.getElementById(listTargetId);
    function renderGuestList() {
      if (!listEl) return;
      var reviews = S.getGuestReviews();
      if (!reviews.length) {
        listEl.innerHTML =
          '<div class="notice">No locally submitted guest feedback yet on this browser. You can view verified ratings on <a href="' + S.escapeHtml(cfg.GOOGLE_MAPS_URL) + '" target="_blank" rel="noopener noreferrer" class="text-gold" style="text-decoration:underline;">Google Reviews</a> or share your own feedback below.</div>';
        return;
      }
      listEl.innerHTML = reviews.map(function (rev) {
        return '<article class="card">' +
          '<div class="flex-between">' +
            '<strong>' + S.escapeHtml(rev.name) + '</strong>' +
            '<span class="status-chip">' + S.escapeHtml(rev.rating) + ' / 5 ★</span>' +
          '</div>' +
          '<p class="text-sm mt-1" style="margin-bottom:6px;">' + S.escapeHtml(rev.comment) + '</p>' +
          '<div class="text-sm text-muted">Submitted via website feedback form · ' + new Date(rev.createdAt).toLocaleDateString('en-IN') + '</div>' +
        '</article>';
      }).join('');
    }
    renderGuestList();

    var form = document.getElementById(formId);
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = form.querySelector('[name="name"]').value.trim();
        var rating = form.querySelector('[name="rating"]').value;
        var comment = form.querySelector('[name="comment"]').value.trim();
        if (!name || !comment) {
          UI.showToast('Please enter your name and feedback.');
          return;
        }
        S.addGuestReview({ name: name, rating: rating, comment: comment });
        form.reset();
        renderGuestList();
        UI.showToast('Thank you! Your feedback has been saved locally.');
      });
    }
  }

  /* ---------------- HOME PAGE ---------------- */
  function initHome() {
    var cfg = S.getConfig();
    var menu = S.getMenu();

    var heroTitle = document.getElementById('hero-title');
    if (heroTitle && cfg.content && cfg.content.heroTitle) {
      heroTitle.innerHTML = cfg.content.heroTitle;
    }
    var heroLead = document.getElementById('hero-lead');
    if (heroLead && cfg.content && cfg.content.heroLead) {
      heroLead.textContent = cfg.content.heroLead;
    }

    var popularGrid = document.getElementById('home-popular-grid');
    if (popularGrid) {
      var popular = menu.filter(function (m) { return m.popular && m.available !== false; }).slice(0, 8);
      popularGrid.innerHTML = popular.map(UI.renderDishCard).join('');
      UI.bindDishCardEvents(popularGrid);
      UI.initRevealObserver();
    }

    // Cuisine highlight tabs on homepage
    var cuisineHost = document.getElementById('home-cuisine-grid');
    var cuisineTabs = document.querySelectorAll('[data-home-cuisine]');
    function renderCuisineTab(cat) {
      if (!cuisineHost) return;
      var matches = menu.filter(function (m) {
        return m.category === cat || (Array.isArray(m.tags) && m.tags.indexOf(cat) !== -1);
      }).slice(0, 6);
      cuisineHost.innerHTML = matches.map(UI.renderDishCard).join('');
      UI.bindDishCardEvents(cuisineHost);
      UI.initRevealObserver();
    }
    if (cuisineTabs.length && cuisineHost) {
      cuisineTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          cuisineTabs.forEach(function (t) { t.classList.remove('active'); });
          this.classList.add('active');
          renderCuisineTab(this.dataset.homeCuisine);
        });
      });
      renderCuisineTab('Chinese');
    }

    renderDeliveryBand('home-delivery-band');
    renderReviewsSection('home-ratings-grid', 'home-guest-reviews', 'home-review-form');

    var hoursEl = document.getElementById('home-hours');
    if (hoursEl) hoursEl.textContent = cfg.openingHoursDisplay;
    var addrEl = document.getElementById('home-address');
    if (addrEl) addrEl.textContent = cfg.address;
  }

  /* ---------------- MENU & ORDER ONLINE PAGES ---------------- */
  function initMenuCatalog(opts) {
    opts = opts || {};
    var menu = S.getMenu();
    var catRow = document.getElementById('menu-category-pills');
    var grid = document.getElementById('menu-items-grid');
    var searchInput = document.getElementById('menu-search');
    var sortSelect = document.getElementById('menu-sort');
    var dietSelect = document.getElementById('menu-diet');
    var onlyAvail = document.getElementById('menu-only-available');
    var countLabel = document.getElementById('menu-result-count');

    if (!grid) return;

    var params = new URLSearchParams(global.location.search);
    var activeCategory = params.get('category') || 'All';

    if (catRow) {
      catRow.innerHTML = D.CATEGORIES.map(function (c) {
        var cls = c === activeCategory ? 'filter-pill active' : 'filter-pill';
        return '<button type="button" class="' + cls + '" data-cat="' + S.escapeHtml(c) + '">' + S.escapeHtml(c) + '</button>';
      }).join('');

      catRow.querySelectorAll('[data-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCategory = this.dataset.cat;
          catRow.querySelectorAll('[data-cat]').forEach(function (b) { b.classList.remove('active'); });
          this.classList.add('active');
          render();
        });
      });
    }

    function render() {
      var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      var sortBy = sortSelect ? sortSelect.value : 'popular';
      var diet = dietSelect ? dietSelect.value : 'all';
      var availOnly = onlyAvail ? onlyAvail.checked : false;

      var list = menu.filter(function (item) {
        if (activeCategory !== 'All') {
          var inTags = Array.isArray(item.tags) && item.tags.indexOf(activeCategory) !== -1;
          if (item.category !== activeCategory && !inTags) return false;
        }
        if (diet !== 'all' && item.diet !== diet) return false;
        if (availOnly && item.available === false) return false;
        if (q) {
          var hay = (item.name + ' ' + item.description + ' ' + item.category + ' ' + (item.portion || '')).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (sortBy === 'price-asc') {
        list.sort(function (a, b) { return a.price - b.price; });
      } else if (sortBy === 'price-desc') {
        list.sort(function (a, b) { return b.price - a.price; });
      } else if (sortBy === 'name') {
        list.sort(function (a, b) { return a.name.localeCompare(b.name); });
      } else {
        list.sort(function (a, b) { return (b.popular ? 1 : 0) - (a.popular ? 1 : 0); });
      }

      if (countLabel) {
        countLabel.textContent = 'Showing ' + list.length + ' dish' + (list.length === 1 ? '' : 'es');
      }

      if (!list.length) {
        grid.innerHTML = '<div class="notice" style="grid-column:1/-1;">No menu items matched your filters. Try clearing your search or selecting <strong>All</strong> categories.</div>';
        return;
      }

      grid.innerHTML = list.map(UI.renderDishCard).join('');
      UI.bindDishCardEvents(grid);
      UI.initRevealObserver();
    }

    if (searchInput) searchInput.addEventListener('input', render);
    if (sortSelect) sortSelect.addEventListener('change', render);
    if (dietSelect) dietSelect.addEventListener('change', render);
    if (onlyAvail) onlyAvail.addEventListener('change', render);

    if (opts.deliveryBandId) {
      renderDeliveryBand(opts.deliveryBandId);
    }

    render();
  }

  /* ---------------- PRODUCT DETAIL PAGE ---------------- */
  function initProductDetail() {
    var host = document.getElementById('product-detail-root');
    if (!host) return;
    var menu = S.getMenu();
    var params = new URLSearchParams(global.location.search);
    var id = params.get('id');
    var slug = params.get('product') || params.get('slug');

    var item = menu.find(function (m) {
      return (id && m.id === id) || (slug && m.slug === slug);
    }) || menu[0];

    if (!item) {
      host.innerHTML = '<div class="notice">Dish not found. <a href="menu.html" class="text-gold">Return to Menu</a></div>';
      return;
    }

    document.title = item.name + ' | Vivano Grill Menu';

    var variantField = '';
    if (Array.isArray(item.variants) && item.variants.length) {
      variantField =
        '<div class="field">' +
          '<label for="pd-variant">Preparation / Flavour</label>' +
          '<select id="pd-variant" class="select">' +
            item.variants.map(function (v) {
              return '<option value="' + S.escapeHtml(v) + '">' + S.escapeHtml(v) + '</option>';
            }).join('') +
          '</select>' +
        '</div>';
    }

    host.innerHTML =
      '<div class="breadcrumbs">' +
        '<a href="index.html">Home</a> <span>/</span>' +
        '<a href="menu.html">Menu</a> <span>/</span>' +
        '<span>' + S.escapeHtml(item.name) + '</span>' +
      '</div>' +
      '<div class="grid grid-2" style="gap:28px;align-items:start;">' +
        '<div class="hero-photo-frame" style="aspect-ratio:4/3;">' +
          '<img src="' + S.escapeHtml(item.image) + '" alt="' + S.escapeHtml(item.name) + '">' +
        '</div>' +
        '<div class="card">' +
          '<div class="flex-between mb-2">' +
            UI.dietLabelHtml(item.diet) +
            (item.available === false ? '<span class="tag-badge unavailable">Currently Unavailable</span>' : (item.popular ? '<span class="tag-badge">Popular Choice</span>' : '')) +
          '</div>' +
          '<span class="dish-category-label">' + S.escapeHtml(item.category) + '</span>' +
          '<h1 class="mt-1">' + S.escapeHtml(item.name) + '</h1>' +
          '<div style="font-size:1.5rem;font-weight:700;color:var(--gold);margin-block:8px;">' +
            (item.startingFrom ? 'Starting from ' : '') + S.formatINR(item.price) + (item.startingFrom ? '+' : '') +
          '</div>' +
          (item.portion ? '<p class="text-sm text-gold">Portion / Note: ' + S.escapeHtml(item.portion) + '</p>' : '') +
          '<p class="text-muted">' + S.escapeHtml(item.description) + '</p>' +
          '<div class="form-grid mt-3">' +
            variantField +
            '<div class="field">' +
              '<label for="pd-notes">Special Kitchen Instructions (Optional)</label>' +
              '<input id="pd-notes" class="input" type="text" placeholder="Spice level or cooking notes">' +
            '</div>' +
            '<div class="flex-between">' +
              '<div class="qty-control">' +
                '<button type="button" id="pd-dec" aria-label="Decrease quantity">&minus;</button>' +
                '<span id="pd-qty">1</span>' +
                '<button type="button" id="pd-inc" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<button type="button" id="pd-add" class="btn btn-primary" style="flex:1;" ' + (item.available === false ? 'disabled' : '') + '>' +
                (item.available === false ? 'Currently Unavailable' : 'Add to Cart') +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">' +
            '<a href="cart.html" class="btn btn-outline btn-sm">Go to Cart</a>' +
            '<a href="menu.html" class="btn btn-outline btn-sm">Back to Full Menu</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    var qty = 1;
    var qtyEl = document.getElementById('pd-qty');
    document.getElementById('pd-dec').addEventListener('click', function () {
      qty = Math.max(1, qty - 1);
      qtyEl.textContent = String(qty);
    });
    document.getElementById('pd-inc').addEventListener('click', function () {
      qty = Math.min(25, qty + 1);
      qtyEl.textContent = String(qty);
    });
    document.getElementById('pd-add').addEventListener('click', function () {
      if (item.available === false) return;
      var vEl = document.getElementById('pd-variant');
      var nEl = document.getElementById('pd-notes');
      S.addToCart(item.id, qty, vEl ? vEl.value : '', nEl ? nEl.value : '');
      UI.showToast(qty + ' × ' + item.name + ' added to cart');
    });

    var relatedHost = document.getElementById('related-dishes-grid');
    if (relatedHost) {
      var related = menu.filter(function (m) {
        return m.id !== item.id && (m.category === item.category || (m.tags || []).indexOf(item.category) !== -1);
      }).slice(0, 4);
      relatedHost.innerHTML = related.map(UI.renderDishCard).join('');
      UI.bindDishCardEvents(relatedHost);
      UI.initRevealObserver();
    }
  }

  /* ---------------- GALLERY PAGE ---------------- */
  function initGallery() {
    var grid = document.getElementById('gallery-grid');
    var filterRow = document.getElementById('gallery-filters');
    if (!grid) return;
    var items = S.getGallery();
    var cats = ['All'].concat(Array.from(new Set(items.map(function (g) { return g.category; }))));
    var active = 'All';

    if (filterRow) {
      filterRow.innerHTML = cats.map(function (c) {
        return '<button type="button" class="filter-pill ' + (c === active ? 'active' : '') + '" data-gcat="' + S.escapeHtml(c) + '">' + S.escapeHtml(c) + '</button>';
      }).join('');
      filterRow.querySelectorAll('[data-gcat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          active = this.dataset.gcat;
          filterRow.querySelectorAll('[data-gcat]').forEach(function (b) { b.classList.remove('active'); });
          this.classList.add('active');
          render();
        });
      });
    }

    function openLightbox(entry) {
      var ov = document.getElementById('gallery-lightbox');
      if (!ov) {
        ov = document.createElement('div');
        ov.id = 'gallery-lightbox';
        ov.className = 'modal-overlay';
        document.body.appendChild(ov);
        ov.addEventListener('click', function (e) {
          if (e.target === ov) ov.classList.remove('open');
        });
      }
      ov.innerHTML =
        '<div class="lightbox-card" role="dialog" aria-label="Gallery Image Preview">' +
          '<div class="flex-between mb-2">' +
            '<strong>' + S.escapeHtml(entry.title) + '</strong>' +
            '<button type="button" class="icon-btn" id="close-lightbox" aria-label="Close Preview">&times;</button>' +
          '</div>' +
          '<img src="' + S.escapeHtml(entry.image) + '" alt="' + S.escapeHtml(entry.title) + '">' +
          '<p class="text-sm text-muted mt-2" style="margin-bottom:0;">' + S.escapeHtml(entry.caption) + '</p>' +
        '</div>';
      ov.classList.add('open');
      document.getElementById('close-lightbox').addEventListener('click', function () {
        ov.classList.remove('open');
      });
    }

    function render() {
      var list = active === 'All' ? items : items.filter(function (g) { return g.category === active; });
      grid.innerHTML = list.map(function (g) {
        return '<button type="button" class="gallery-item reveal" data-gal-id="' + S.escapeHtml(g.id) + '" aria-label="Open ' + S.escapeHtml(g.title) + '">' +
          '<img src="' + S.escapeHtml(g.image) + '" alt="' + S.escapeHtml(g.title) + '" loading="lazy">' +
          '<div class="gallery-caption"><strong>' + S.escapeHtml(g.title) + '</strong><div class="text-sm" style="opacity:0.85;">' + S.escapeHtml(g.category) + '</div></div>' +
        '</button>';
      }).join('');
      grid.querySelectorAll('[data-gal-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var found = items.find(function (x) { return x.id === btn.dataset.galId; });
          if (found) openLightbox(found);
        });
      });
      UI.initRevealObserver();
    }

    render();
  }

  /* ---------------- ABOUT & CONTACT ---------------- */
  function initAbout() {
    var cfg = S.getConfig();
    var intro = document.getElementById('about-intro-text');
    if (intro && cfg.content && cfg.content.aboutIntro) {
      intro.textContent = cfg.content.aboutIntro;
    }
    renderReviewsSection('about-ratings-grid', null, null);
  }

  function initContact() {
    var cfg = S.getConfig();
    var addr = document.getElementById('contact-address');
    var phone = document.getElementById('contact-phone-link');
    var hours = document.getElementById('contact-hours');
    var mapFrame = document.getElementById('contact-map-frame');
    var dirBtn = document.getElementById('contact-directions-btn');
    var swiggyBtn = document.getElementById('contact-swiggy-btn');
    var zomatoBtn = document.getElementById('contact-zomato-btn');
    var fbBtn = document.getElementById('contact-fb-btn');

    if (addr) addr.textContent = cfg.address + ' (' + cfg.addressSecondary + ')';
    if (phone) {
      phone.textContent = cfg.phone;
      phone.href = 'tel:' + cfg.phoneTel;
    }
    if (hours) hours.textContent = cfg.openingHoursDisplay + ' — ' + cfg.openingScheduleNote;
    if (mapFrame) mapFrame.src = cfg.GOOGLE_MAPS_EMBED_URL;
    if (dirBtn) dirBtn.href = cfg.GOOGLE_MAPS_URL;
    if (swiggyBtn) swiggyBtn.href = cfg.SWIGGY_RESTAURANT_URL;
    if (zomatoBtn) zomatoBtn.href = cfg.ZOMATO_RESTAURANT_URL;
    if (fbBtn) fbBtn.href = cfg.FACEBOOK_URL;

    var form = document.getElementById('contact-form');
    var statusBox = document.getElementById('contact-form-status');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = form.querySelector('[name="name"]').value.trim();
        var phoneVal = form.querySelector('[name="phone"]').value.trim();
        var message = form.querySelector('[name="message"]').value.trim();
        if (!name || !S.isValidPhone(phoneVal) || !message) {
          UI.showToast('Please enter your name, a valid phone number, and your message.');
          return;
        }
        S.addMessage({ name: name, phone: phoneVal, subject: form.querySelector('[name="subject"]').value.trim(), message: message });
        form.reset();
        if (statusBox) {
          statusBox.innerHTML = '<div class="notice">Your inquiry has been saved locally in this browser. Because this static website does not have a live email server configured, please call <a href="tel:' + S.escapeHtml(cfg.phoneTel) + '" class="text-gold" style="text-decoration:underline;">' + S.escapeHtml(cfg.phone) + '</a> for immediate restaurant assistance.</div>';
        }
        UI.showToast('Inquiry saved. Call +91 7439844855 for immediate response.');
      });
    }
  }

  global.VivanoPublicPages = {
    initHome: initHome,
    initMenuCatalog: initMenuCatalog,
    initProductDetail: initProductDetail,
    initGallery: initGallery,
    initAbout: initAbout,
    initContact: initContact
  };
})(window);
