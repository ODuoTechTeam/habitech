document.addEventListener('DOMContentLoaded', function () {

  // ===== HEADER SCROLL EFFECT =====
  var header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ===== MOBILE MENU =====
  var menuToggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  var iconMenu = document.getElementById('iconMenu');
  var iconClose = document.getElementById('iconClose');
  var mobileLinks = document.querySelectorAll('.mobile-nav-link');

  menuToggle.addEventListener('click', function () {
    var isOpen = mobileMenu.classList.contains('open');
    if (isOpen) {
      mobileMenu.classList.remove('open');
      iconMenu.style.display = 'block';
      iconClose.style.display = 'none';
    } else {
      mobileMenu.classList.add('open');
      iconMenu.style.display = 'none';
      iconClose.style.display = 'block';
    }
  });

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      iconMenu.style.display = 'block';
      iconClose.style.display = 'none';
    });
  });

  // ===== SHOWCASE CAROUSEL =====
  var slides = [
    {
      title: 'Container Modular Escritório',
      desc: 'Espaços funcionais e confortáveis, prontos para uso imediato em qualquer canteiro ou empresa.'
    },
    {
      title: 'Container Modular Alojamento',
      desc: 'Alojamentos completos com isolamento termoacústico e acabamento de alta qualidade.'
    },
    {
      title: 'Container Modular Personalizado',
      desc: 'Projetos sob medida que atendem às necessidades específicas de cada cliente.'
    }
  ];

  var currentSlide = 0;
  var slideImages = [
    document.getElementById('slideImg0'),
    document.getElementById('slideImg1'),
    document.getElementById('slideImg2')
  ];
  var slideTitle = document.getElementById('slideTitle');
  var slideDesc = document.getElementById('slideDesc');
  var thumbnails = document.querySelectorAll('.showcase-thumb');

  function goToSlide(index) {
    slideImages[currentSlide].classList.add('hidden');
    thumbnails[currentSlide].classList.remove('active');

    currentSlide = index;

    slideImages[currentSlide].classList.remove('hidden');
    thumbnails[currentSlide].classList.add('active');
    slideTitle.textContent = slides[currentSlide].title;
    slideDesc.textContent = slides[currentSlide].desc;
  }

  document.getElementById('prevSlide').addEventListener('click', function () {
    var prev = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    goToSlide(prev);
  });

  document.getElementById('nextSlide').addEventListener('click', function () {
    var next = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;
    goToSlide(next);
  });

  thumbnails.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      var index = parseInt(this.getAttribute('data-slide'), 10);
      goToSlide(index);
    });
  });

  // ===== SCROLL ANIMATIONS (IntersectionObserver) =====
  var animatedElements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, index) {
        if (entry.isIntersecting) {
          // Add a small stagger delay based on element position among siblings
          var parent = entry.target.parentElement;
          var siblings = parent ? parent.querySelectorAll('.animate-on-scroll') : [];
          var siblingIndex = Array.prototype.indexOf.call(siblings, entry.target);
          var delay = siblingIndex * 100;

          setTimeout(function () {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    animatedElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ===== FOOTER YEAR =====
  var footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = '© ' + new Date().getFullYear() + ' Habitech Containers Modulares. Todos os direitos reservados.';
  }

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        var headerHeight = header.offsetHeight;
        var targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});
