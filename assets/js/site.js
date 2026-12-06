(function ($) {
  "use strict";
  $(function () {
    // Menu mobile
    $('#mobile-menu').meanmenu({
      meanMenuContainer: '.mobile-menu',
      meanScreenWidth: "1199",
      meanExpand: ['<i class="fa-solid fa-plus"></i>']
    });
    $(".sidebar__toggle").on("click", function () {
      $(".offcanvas__info").addClass("info-open");
      $(".offcanvas__overlay").addClass("overlay-open");
    });
    $(".offcanvas__close, .offcanvas__overlay").on("click", function () {
      $(".offcanvas__info").removeClass("info-open");
      $(".offcanvas__overlay").removeClass("overlay-open");
    });
    $(document).on("click", ".mobile-menu a", function () {
      $(".offcanvas__info").removeClass("info-open");
      $(".offcanvas__overlay").removeClass("overlay-open");
    });

    // En-tête collant
    $(window).on("scroll", function () {
      $("#header-sticky").toggleClass("sticky", $(this).scrollTop() > 250);
      var nearEnd = $(this).scrollTop() + $(window).height() >= $(document).height() - 10;
      $("#back-top").toggleClass("show", nearEnd);
    });
    $(document).on('click', '#back-top', function () {
      $('html, body').animate({ scrollTop: 0 }, 600);
      return false;
    });

    // Liens vers un onglet du menu
    $(document).on("click", "a.js-tab", function (e) {
      var id = $(this).attr("href");
      var trigger = document.querySelector('.food-menu-section a.nav-link[href="' + id + '"]');
      if (trigger) {
        e.preventDefault();
        bootstrap.Tab.getOrCreateInstance(trigger).show();
        $('html, body').animate({ scrollTop: $("#menu").offset().top - 80 }, 500);
      }
    });

    // Curseurs de défilement
    if ($('.head-top-slider').length) {
      new Swiper(".head-top-slider", {
        direction: "vertical", spaceBetween: 24, speed: 1000, loop: true,
        autoplay: { delay: 3500, disableOnInteraction: false },
        navigation: { nextEl: ".header-top-wrap .array-next", prevEl: ".header-top-wrap .array-prev" }
      });
    }
    if ($('.hero-slider').length) {
      new Swiper(".hero-slider", {
        loop: true, speed: 1000, effect: "fade", fadeEffect: { crossFade: true },
        autoplay: { delay: 5500, disableOnInteraction: false },
        pagination: { el: ".dot", clickable: true }
      });
    }
    if ($('.shop-category-slider').length) {
      new Swiper(".shop-category-slider", {
        spaceBetween: 24, speed: 900, loop: true,
        autoplay: { delay: 3500, disableOnInteraction: true },
        pagination: { el: ".dot2", clickable: true },
        breakpoints: {
          1599: { slidesPerView: 5 }, 1399: { slidesPerView: 4.5 }, 1199: { slidesPerView: 4 },
          991: { slidesPerView: 3 }, 767: { slidesPerView: 2.5 }, 575: { slidesPerView: 2 },
          400: { slidesPerView: 1.3 }, 0: { slidesPerView: 1 }
        }
      });
    }
    // Crochet pour le futur module de reservation en ligne (inactif par defaut)
    $(document).on("click", "[data-reserve-cta]", function (e) {
      var cfg = window.LMG_CONFIG || {};
      if (cfg.RESERVATIONS_ENABLED && typeof window.LMG_openReservation === "function") {
        e.preventDefault();
        window.LMG_openReservation($(this).data("reserve-cta"));
      }
    });

    // Etat d'ouverture (heure de Sherbrooke), a partir des heures affichees sur la page
    (function () {
      var HOURS = { 0: [16, 20], 1: null, 2: [16, 20], 3: [16, 20], 4: [16, 20], 5: [16, 20.5], 6: [16, 20.5] };
      var DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
      function fmt(h) { var m = Math.round((h % 1) * 60), hh = Math.floor(h); return hh + "\u00a0h" + (m ? "\u00a0" + m : ""); }
      function now() {
        try {
          var p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
          var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
          var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
          return { d: map[o.weekday], t: (parseInt(o.hour, 10) % 24) + parseInt(o.minute, 10) / 60 };
        } catch (e) { return null; }
      }
      var n = now(); if (!n) return;
      var h = HOURS[n.d], txt, open = false;
      if (h && n.t >= h[0] && n.t < h[1]) { open = true; txt = "Ouvert maintenant, jusqu\u2019\u00e0 " + fmt(h[1]); }
      else if (h && n.t < h[0]) { open = true; txt = "Ouvert ce soir d\u00e8s " + fmt(h[0]); }
      else {
        var k = 1, nd; while (k <= 7) { nd = (n.d + k) % 7; if (HOURS[nd]) break; k++; }
        txt = "Ferm\u00e9 pour le moment, ouvert " + (k === 1 ? "demain" : DAYS[nd]) + " d\u00e8s " + fmt(HOURS[nd][0]);
      }
      $("[data-open-status]").each(function () {
        $(this).toggleClass("is-closed", !open).find(".txt").text(txt);
      });
    })();
    new WOW().init();
  });
  $(window).on('load', function () { $(".preloader").fadeOut(500); });
})(jQuery);
