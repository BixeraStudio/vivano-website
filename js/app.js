/* ==========================================================================
   VIVANO GRILL — Application Entrypoint
   ========================================================================== */
(function (global) {
  'use strict';

  function boot() {
    if (global.VivanoUI) {
      global.VivanoUI.initChrome();
    }

    var page = document.body.getAttribute('data-page');
    var Pub = global.VivanoPublicPages || {};
    var Com = global.VivanoCommercePages || {};

    switch (page) {
      case 'home':
        if (Pub.initHome) Pub.initHome();
        break;
      case 'menu':
        if (Pub.initMenuCatalog) Pub.initMenuCatalog({ deliveryBandId: 'menu-delivery-band' });
        break;
      case 'order':
        if (Pub.initMenuCatalog) Pub.initMenuCatalog({ deliveryBandId: 'order-delivery-band' });
        break;
      case 'product':
        if (Pub.initProductDetail) Pub.initProductDetail();
        break;
      case 'about':
        if (Pub.initAbout) Pub.initAbout();
        break;
      case 'gallery':
        if (Pub.initGallery) Pub.initGallery();
        break;
      case 'contact':
        if (Pub.initContact) Pub.initContact();
        break;
      case 'cart':
        if (Com.initCartPage) Com.initCartPage();
        break;
      case 'checkout':
        if (Com.initCheckoutPage) Com.initCheckoutPage();
        break;
      case 'order-tracking':
        if (Com.initOrderTracking) Com.initOrderTracking();
        break;
      case 'reservations':
        if (Com.initReservationsPage) Com.initReservationsPage();
        break;
      case 'account':
        if (Com.initAccountPage) Com.initAccountPage();
        break;
      case 'admin':
        if (Com.initAdminPage) Com.initAdminPage();
        break;
      default:
        break;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
