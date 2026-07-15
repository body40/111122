document.addEventListener('DOMContentLoaded', () => {
  const mobile = window.matchMedia('(max-width: 700px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const selectors = [
    ['.services-grid', '.info-card'],
    ['.values-grid', '.value-card'],
    ['.criteria-grid', ':scope > div'],
    ['.method-grid', ':scope > article'],
    ['.experts-section .container', ':scope > .expert-card']
  ];

  const carousels = [];

  selectors.forEach(([groupSelector, itemSelector], groupIndex) => {
    document.querySelectorAll(groupSelector).forEach((group) => {
      const items = Array.from(group.querySelectorAll(itemSelector));
      if (items.length < 2) return;

      let active = 0;
      let timer = null;
      const controls = document.createElement('div');
      controls.className = 'mobile-card-controls';
      controls.setAttribute('aria-label', 'التنقل بين الكروت');
      controls.innerHTML = '<button type="button" class="mobile-card-next" aria-label="الكارت التالي">‹</button><div class="mobile-card-dots"></div><button type="button" class="mobile-card-prev" aria-label="الكارت السابق">›</button>';
      group.insertAdjacentElement('afterend', controls);

      const dotsBox = controls.querySelector('.mobile-card-dots');
      const dots = items.map((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'mobile-card-dot';
        dot.setAttribute('aria-label', `عرض الكارت ${index + 1}`);
        dot.addEventListener('click', () => show(index, true));
        dotsBox.appendChild(dot);
        return dot;
      });

      function show(index, restart = false) {
        active = (index + items.length) % items.length;
        items.forEach((item, itemIndex) => {
          const isActive = itemIndex === active;
          item.classList.toggle('is-mobile-active', isActive);
          item.setAttribute('aria-hidden', mobile.matches && !isActive ? 'true' : 'false');
        });
        dots.forEach((dot, dotIndex) => dot.classList.toggle('is-active', dotIndex === active));
        if (restart) start();
      }

      function stop() {
        if (timer) window.clearInterval(timer);
        timer = null;
      }

      function start() {
        stop();
        if (mobile.matches && !reduceMotion.matches) {
          timer = window.setInterval(() => show(active + 1), 4000 + groupIndex * 200);
        }
      }

      controls.querySelector('.mobile-card-next').addEventListener('click', () => show(active + 1, true));
      controls.querySelector('.mobile-card-prev').addEventListener('click', () => show(active - 1, true));
      group.classList.add('mobile-card-group');
      show(0);
      start();
      carousels.push({ group, items, controls, show, start, stop });
    });
  });

  function syncMode() {
    carousels.forEach((carousel) => {
      carousel.controls.hidden = !mobile.matches;
      carousel.group.classList.toggle('mobile-carousel-ready', mobile.matches);
      if (mobile.matches) {
        carousel.show(0);
        carousel.start();
      } else {
        carousel.stop();
        carousel.items.forEach((item) => {
          item.classList.remove('is-mobile-active');
          item.removeAttribute('aria-hidden');
        });
      }
    });
  }

  mobile.addEventListener('change', syncMode);
  reduceMotion.addEventListener('change', syncMode);
  syncMode();
});
