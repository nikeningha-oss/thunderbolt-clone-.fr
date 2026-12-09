/* ============================================================
   THUNDERBOLT CARRIERS — MAIN JS
   Vanilla + jQuery where Swiper needs it
   ============================================================ */
(function ($) {
  'use strict';

  $(document).ready(function () {

    /* ---------- PRELOADER ---------- */
    var $preloader = $('#preloader');
    if ($preloader.length) {
      setTimeout(function () {
        $preloader.addClass('hidden');
        setTimeout(function () { $preloader.remove(); }, 400);
      }, 400);
    }

    /* ---------- HEADER SCROLL ---------- */
    var $header = $('.site-header');
    function handleHeaderScroll() {
      if ($(window).scrollTop() > 50) {
        $header.addClass('scrolling');
      } else {
        $header.removeClass('scrolling');
      }
    }
    handleHeaderScroll();
    $(window).on('scroll', handleHeaderScroll);

    /* ---------- MOBILE OFFCANVAS ---------- */
    var $drawer  = $('.kariez-offcanvas-drawer');
    var $overlay = $('.kariez-body-overlay');

    $('.trigger-off-canvas').on('click', function (e) {
      e.preventDefault();
      $drawer.toggleClass('is-open');
    });
    $overlay.on('click', function () {
      $drawer.removeClass('is-open');
    });

    /* ---------- SEARCH OVERLAY ---------- */
    var $search = $('#header-search');
    $('.js-open-search').on('click', function (e) {
      e.preventDefault();
      $search.addClass('open');
      $search.find('input[type=search]').focus();
    });
    $search.find('.close, .header-search').on('click keyup', function (e) {
      if (e.target === this || e.keyCode === 27 || e.type === 'keyup' && e.keyCode === 27) {
        $search.removeClass('open');
      }
    });
    $search.find('button.search-btn').on('click', function (e) {
      if (!$search.find('input[type=search]').val()) {
        e.preventDefault();
        $search.find('input[type=search]').focus();
      }
    });

    /* ---------- BACK TO TOP (progress ring) ---------- */
    var $totop = $('.kariez-bc-totop');
    function updateTotop() {
      var scrollTop    = $(window).scrollTop();
      var docHeight    = $(document).height();
      var winHeight    = $(window).height();
      var percent      = 100 * scrollTop / (docHeight - winHeight);

      if (scrollTop > 300) $totop.addClass('active');
      else                 $totop.removeClass('active');

      $totop.find('.progress').css('height', 'calc(' + percent + '% - 6px)');
    }
    updateTotop();
    $(window).on('scroll', updateTotop);
    $totop.on('click', function (e) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: 0 }, 600);
    });

    /* ---------- HERO SWIPER ---------- */
    if ($('.rt-swiper-hero-slider').length && typeof Swiper !== 'undefined') {
      new Swiper('.rt-swiper-hero-slider', {
        loop: true,
        speed: 1000,
        slidesPerView: 1,
        spaceBetween: 0,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: {
          el: '.rt-hero-slider .swiper-pagination',
          clickable: true
        }
      });
    }

    /* ---------- TESTIMONIAL SWIPER ---------- */
    if ($('.section-testimonials .rt-swiper-slider').length && typeof Swiper !== 'undefined') {
      new Swiper('.section-testimonials .rt-swiper-slider', {
        loop: true,
        speed: 800,
        slidesPerView: 1,
        spaceBetween: 30,
        autoplay: { delay: 6000, disableOnInteraction: false },
        pagination: {
          el: '.section-testimonials .swiper-pagination',
          clickable: true
        },
        breakpoints: {
          768: { slidesPerView: 2, spaceBetween: 24 }
        }
      });
    }

    /* ---------- COUNTER UP (on scroll) ---------- */
    function animateCounter($el) {
      if ($el.data('counted')) return;
      var target   = parseInt($el.attr('data-num'), 10) || 0;
      var duration = 2000;
      var start    = null;

      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var value    = Math.floor(progress * target);
        $el.text(value.toLocaleString());
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          $el.text(target.toLocaleString());
          $el.data('counted', true);
        }
      }
      requestAnimationFrame(step);
    }

    if ('IntersectionObserver' in window) {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter($(entry.target));
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });

      $('.counter').each(function () {
        counterObserver.observe(this);
      });
    } else {
      $('.counter').each(function () { animateCounter($(this)); });
    }

    /* ---------- PROGRESS BARS (animate on scroll) ---------- */
    function animateBars(scope) {
      $(scope).find('.skill-per').each(function () {
        if ($(this).data('animated')) return;
        var per = $(this).attr('data-per') || 0;
        $(this).css('width', per + '%');
        $(this).data('animated', true);
      });
    }

    if ('IntersectionObserver' in window) {
      var barObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateBars(entry.target);
            barObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });

      $('.rt-progress-bar').each(function () {
        barObserver.observe(this);
      });
    } else {
      $('.rt-progress-bar').each(function () { animateBars(this); });
    }

    /* ---------- CREATIVE SERVICES (hover image swap) ---------- */
    $('.rt_creative-service_wrapper').each(function () {
      var $wrapper   = $(this);
      var $images    = $wrapper.find('.service-img-box');
      var $items     = $wrapper.find('.service-item');

      // Load background images from data attribute
      $images.each(function () {
        var url = $(this).data('bg-image');
        if (url) {
          $(this).css('backgroundImage', 'url("' + url + '")');
        }
      });

      // Activate first by default
      $images.first().addClass('service-img-active');

      $items.on('mouseenter', function () {
        var id = $(this).data('tab');
        $items.removeClass('item-active');
        $(this).addClass('item-active');
        $images.removeClass('service-img-active');
        $wrapper.find('#' + id).addClass('service-img-active');
      });
    });

    /* ---------- MOBILE CREATIVE SERVICES background img ---------- */
    $('.rt_creative-service_wrapper').each(function () {
      var $wrapper = $(this);
      $wrapper.find('.service-item').each(function () {
        var $item = $(this);
        var tabId = $item.data('tab');
        if (tabId && window.innerWidth <= 991) {
          var bg = $wrapper.find('#' + tabId).data('bg-image');
          if (bg) {
            $item.css('backgroundImage', 'linear-gradient(transparent 50%, rgba(0,0,0,.4) 100%), url("' + bg + '")');
            $item.css('backgroundSize', 'cover');
            $item.css('backgroundPosition', 'center');
          }
        }
      });
    });

    /* ---------- SMOOTH ANCHOR (in-page only) ---------- */
    $('a[href^="#"]:not([href="#"])').on('click', function (e) {
      var target = $(this.hash);
      if (target.length) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: target.offset().top - 80 }, 600);
      }
    });

    /* ---------- ESC closes overlays ---------- */
    $(document).on('keyup', function (e) {
      if (e.keyCode === 27) {
        $search.removeClass('open');
        $drawer.removeClass('is-open');
      }
    });

    /* ---------- HANDLE LARGE IMAGE LOADING (creative services) ---------- */
    // Preload service bg images for smooth hover
    $('.service-img-box').each(function () {
      var url = $(this).data('bg-image');
      if (url) {
        var img = new Image();
        img.src = url;
      }
    });

  }); // doc ready

})(jQuery);