(() => {
  'use strict';

  const SLIDE_WIDTH = 1280;
  const SLIDE_HEIGHT = 720;
  const MOBILE_BREAKPOINT = 820;

  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotButtons = Array.from(document.querySelectorAll('.dot-btn'));
  const overviewCards = Array.from(document.querySelectorAll('.ov-card'));

  const stageScaler = document.getElementById('stageScaler');
  const deckViewport = document.getElementById('deckViewport');
  const slideCounter = document.getElementById('slideCounter');
  const mobileCounter = document.getElementById('mobileCounter');
  const progressFill = document.getElementById('progressFill');

  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const mobilePrev = document.getElementById('mobilePrev');
  const mobileNext = document.getElementById('mobileNext');
  const btnPrint = document.getElementById('btnPrint');
  const btnFullscreen = document.getElementById('btnFullscreen');
  const btnOverview = document.getElementById('btnOverview');
  const btnCloseOverview = document.getElementById('btnCloseOverview');
  const overviewBackdrop = document.getElementById('overviewBackdrop');
  const overviewModal = document.getElementById('overviewModal');

  let currentIndex = 0;

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function updateStageScale() {
    if (!stageScaler || !deckViewport) return;

    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      stageScaler.style.transform = 'none';
      return;
    }

    const styles = window.getComputedStyle(deckViewport);
    const padX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
    const padY = parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);

    const availableW = Math.max(320, deckViewport.clientWidth - padX);
    const availableH = Math.max(240, deckViewport.clientHeight - padY);

    const scale = Math.min(availableW / SLIDE_WIDTH, availableH / SLIDE_HEIGHT, 1.35);
    stageScaler.style.transform = `scale(${scale.toFixed(4)})`;
  }

  function goToSlide(index, updateHash = true) {
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    currentIndex = clamped;

    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === clamped);
      slide.setAttribute('aria-hidden', i === clamped ? 'false' : 'true');
    });

    dotButtons.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === clamped);
      dot.setAttribute('aria-current', i === clamped ? 'step' : 'false');
    });

    overviewCards.forEach((card, i) => {
      card.classList.toggle('is-current', i === clamped);
    });

    const total = slides.length;
    const humanIndex = clamped + 1;

    if (slideCounter) {
      slideCounter.textContent = `${pad(humanIndex)} / ${pad(total)}`;
    }
    if (mobileCounter) {
      mobileCounter.textContent = `Slide ${humanIndex} / ${total}`;
    }
    if (progressFill) {
      progressFill.style.width = `${(humanIndex / total) * 100}%`;
    }

    if (btnPrev) btnPrev.disabled = clamped === 0;
    if (btnNext) btnNext.disabled = clamped === total - 1;
    if (mobilePrev) mobilePrev.disabled = clamped === 0;
    if (mobileNext) mobileNext.disabled = clamped === total - 1;

    if (updateHash) {
      history.replaceState(null, '', `#slide-${humanIndex}`);
    }

    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function nextSlide() {
    if (currentIndex < slides.length - 1) {
      goToSlide(currentIndex + 1);
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  }

  function openOverview() {
    if (!overviewModal) return;
    overviewModal.hidden = false;
  }

  function closeOverview() {
    if (!overviewModal) return;
    overviewModal.hidden = true;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function readInitialHash() {
    const match = window.location.hash.match(/^#slide-(\d+)$/);
    if (!match) return 0;
    const parsed = parseInt(match[1], 10) - 1;
    return Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(slides.length - 1, parsed));
  }

  // Botões de seta e barra superior
  btnPrev?.addEventListener('click', prevSlide);
  btnNext?.addEventListener('click', nextSlide);
  mobilePrev?.addEventListener('click', prevSlide);
  mobileNext?.addEventListener('click', nextSlide);

  dotButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.slideTarget);
      if (!Number.isNaN(target)) goToSlide(target);
    });
  });

  overviewCards.forEach((card) => {
    card.addEventListener('click', () => {
      const target = Number(card.dataset.jump);
      if (!Number.isNaN(target)) {
        goToSlide(target);
        closeOverview();
      }
    });
  });

  btnPrint?.addEventListener('click', () => window.print());
  btnFullscreen?.addEventListener('click', toggleFullscreen);
  btnOverview?.addEventListener('click', openOverview);
  btnCloseOverview?.addEventListener('click', closeOverview);
  overviewBackdrop?.addEventListener('click', closeOverview);

  // Atalhos de teclado
  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (!overviewModal?.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeOverview();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case 'PageDown':
      case ' ':
        event.preventDefault();
        nextSlide();
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
      case 'PageUp':
        event.preventDefault();
        prevSlide();
        break;
      case 'Home':
        event.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        event.preventDefault();
        goToSlide(slides.length - 1);
        break;
      case 'g':
      case 'G':
      case 'o':
      case 'O':
        event.preventDefault();
        openOverview();
        break;
      case 'f':
      case 'F':
        event.preventDefault();
        toggleFullscreen();
        break;
      case 'p':
      case 'P':
        event.preventDefault();
        window.print();
        break;
      default: {
        const num = parseInt(event.key, 10);
        if (num >= 1 && num <= slides.length) {
          event.preventDefault();
          goToSlide(num - 1);
        }
      }
    }
  });

  // Gestos de swipe em dispositivos touch
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });

  window.addEventListener('resize', updateStageScale);
  window.addEventListener('hashchange', () => goToSlide(readInitialHash(), false));

  // Inicialização
  goToSlide(readInitialHash(), false);
  updateStageScale();
  requestAnimationFrame(() => {
    document.body.classList.add('is-ready');
  });
})();
