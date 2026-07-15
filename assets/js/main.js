document.addEventListener('DOMContentLoaded', () => {
  // Use one identical Lead Minds artwork in every page hero/detail header.
  const createBrandArtwork = () => {
    const artwork = document.createElement('div');
    artwork.className = 'brand-artwork';
    artwork.setAttribute('role', 'img');
    artwork.setAttribute('aria-label', 'Lead Minds');

    for (let index = 1; index <= 6; index += 1) {
      const cell = document.createElement('span');
      cell.className = 'brand-artwork__cell brand-artwork__cell--' + index;
      artwork.appendChild(cell);
    }

    return artwork;
  };

  document.querySelectorAll('.page-hero-media').forEach((media) => {
    media.replaceChildren(createBrandArtwork());
    media.classList.add('page-hero-media--brand-artwork');
  });

  document.querySelectorAll('.course-cover, .post-cover').forEach((cover) => {
    const artwork = createBrandArtwork();
    artwork.classList.add('brand-artwork--content');
    cover.replaceWith(artwork);
  });

  // Sticky Header Scroll Effect
  const header = document.querySelector('.site-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on load
  }

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  // Premium Mobile Drawer, Accordions, Swipe gestures and Focus Trap
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  const navPanel = nav?.querySelector('.nav-panel');

  const openDrawer = () => {
    if (!nav) return;
    nav.classList.add('open');
    document.body.classList.add('drawer-open');
    navToggle?.setAttribute('aria-expanded', 'true');
    trapFocus(nav);
  };

  const closeDrawer = () => {
    if (!nav) return;
    nav.classList.remove('open');
    document.body.classList.remove('drawer-open');
    navToggle?.setAttribute('aria-expanded', 'false');
    closeDropdowns();
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (nav.classList.contains('open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    // Close buttons inside drawer
    nav.querySelectorAll('[data-nav-close]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeDrawer();
      });
    });

    // Close when clicking links inside drawer (excluding dropdown toggles)
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (link.closest('[data-nav-dropdown-toggle]')) return;
        closeDrawer();
      });
    });

    // Close when clicking outside the drawer panel (on the overlay backdrop)
    nav.addEventListener('click', (event) => {
      if (navPanel && !navPanel.contains(event.target)) {
        closeDrawer();
      }
    });
  }

  // Dropdowns (Accordion mode on mobile, standard hover/click on desktop)
  const closeDropdowns = (except = null) => {
    document.querySelectorAll('[data-nav-dropdown]').forEach((dropdown) => {
      if (dropdown === except) return;
      dropdown.classList.remove('open');
      dropdown.querySelector('[data-nav-dropdown-toggle]')?.setAttribute('aria-expanded', 'false');
    });
  };

  document.querySelectorAll('[data-nav-dropdown]').forEach((dropdown) => {
    const toggle = dropdown.querySelector('[data-nav-dropdown-toggle]');

    toggle?.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const isOpen = !dropdown.classList.contains('open');
      closeDropdowns(dropdown);
      dropdown.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-nav-dropdown]')) {
      closeDropdowns();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer();
      closeDropdowns();
    }
  });

  // Focus trap implementation
  const trapFocus = (element) => {
    const focusableElements = element.querySelectorAll('a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])');
    if (focusableElements.length === 0) return;
    const firstFocusableElement = focusableElements[0];
    const lastFocusableElement = focusableElements[focusableElements.length - 1];

    // Reset focus to first element when opened
    setTimeout(() => firstFocusableElement.focus(), 50);

    element.addEventListener('keydown', function(e) {
      const isTabPressed = e.key === 'Tab' || e.keyCode === 9;

      if (!isTabPressed) {
        return;
      }

      if (e.shiftKey) { // shift + tab
        if (document.activeElement === firstFocusableElement) {
          lastFocusableElement.focus();
          e.preventDefault();
        }
      } else { // tab
        if (document.activeElement === lastFocusableElement) {
          firstFocusableElement.focus();
          e.preventDefault();
        }
      }
    });
  };

  // Swipe to Close Support on Mobile Drawer
  if (navPanel) {
    let touchStartX = 0;
    let touchEndX = 0;
    
    navPanel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    navPanel.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    const handleSwipe = () => {
      const swipeDistance = touchEndX - touchStartX;
      // Swiping right (towards positive X) closes the right drawer
      if (swipeDistance > 70) {
        closeDrawer();
      }
    };
  }

  // Client-side category filter for blog page
  const applyCategoryFilter = () => {
    const hash = window.location.hash;
    const category = hash ? hash.substring(1) : null;
    
    const cards = document.querySelectorAll('.cards-grid .card');
    if (cards.length === 0) return;

    cards.forEach(card => {
      if (!category || category === 'all' || category === '') {
        card.style.display = '';
      } else {
        const cardCategory = card.getAttribute('data-category');
        if (cardCategory === category) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      }
    });
  };

  window.addEventListener('hashchange', applyCategoryFilter);
  applyCategoryFilter(); // Run on load

  // Theme switcher for both desktop and mobile drawer toggle buttons
  document.querySelectorAll('[data-theme-toggle]').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const body = document.body;
      const nextTheme = body.dataset.theme === 'dark' ? 'light' : 'dark';
      body.dataset.theme = nextTheme;
      document.cookie = 'lead_mines_theme=' + nextTheme + '; path=/; max-age=31536000';
    });
  });

  
  document.querySelectorAll('img').forEach((image) => {
    image.addEventListener('error', () => {
      image.style.display = 'none';
    }, { once: true });
  });

  document.querySelectorAll('[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', () => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', { event_category: 'forms', event_label: 'contact_submission' });
      }
    });
  });

  document.querySelectorAll('[data-card-link]').forEach((card) => {
    const href = card.dataset.cardLink;
    if (!href) {
      return;
    }

    const openCardLink = () => {
      window.location.href = href;
    };

    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button, input, textarea, select, label')) {
        return;
      }

      if (window.getSelection && String(window.getSelection()).trim()) {
        return;
      }

      openCardLink();
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCardLink();
      }
    });
  });

  document.querySelectorAll('[data-slogan-rotator]').forEach((rotator) => {
    const textNode = rotator.querySelector('[data-slogan-text]');
    if (!textNode) {
      return;
    }

    let slogans = [];
    try {
      slogans = JSON.parse(rotator.dataset.slogans || '[]');
    } catch (error) {
      slogans = [];
    }

    slogans = slogans.map((item) => String(item || '').trim()).filter(Boolean);
    if (slogans.length < 2) {
      return;
    }

    let index = 0;
    let frame = 0;
    const waitBetween = 1500;
    const typeDelay = () => 42 + Math.floor(Math.random() * 54);
    const eraseDelay = () => 24 + Math.floor(Math.random() * 30);

    const setText = (value) => {
      textNode.textContent = value;
    };

    const erase = (text, done) => {
      if (frame > 0) {
        window.clearTimeout(frame);
      }

      if (text.length === 0) {
        done();
        return;
      }

      setText(text.slice(0, -1));
      frame = window.setTimeout(() => erase(text.slice(0, -1), done), eraseDelay());
    };

    const type = (text, position, done) => {
      if (frame > 0) {
        window.clearTimeout(frame);
      }

      if (position > text.length) {
        done();
        return;
      }

      setText(text.slice(0, position));
      frame = window.setTimeout(() => type(text, position + 1, done), typeDelay());
    };

    const next = () => {
      index = (index + 1) % slogans.length;
      erase(textNode.textContent || '', () => {
        frame = window.setTimeout(() => {
          type(slogans[index], 0, () => {
            frame = window.setTimeout(next, waitBetween);
          });
        }, 180);
      });
    };

    frame = window.setTimeout(next, waitBetween);
  });

  // Keep WhatsApp and support fixed and available on every full site page.
  const ensureFloatingContacts = () => {
    let floatingBar = document.querySelector('.floating-bar-icons');

    if (!floatingBar) {
      floatingBar = document.createElement('div');
      floatingBar.className = 'floating-bar floating-bar-icons';
      floatingBar.setAttribute('aria-label', 'إجراءات التواصل السريع');
      document.body.appendChild(floatingBar);
    }

    if (!floatingBar.querySelector('.icon-button-whatsapp')) {
      const whatsapp = document.createElement('a');
      whatsapp.className = 'icon-button icon-button-whatsapp';
      whatsapp.href = 'https://wa.me/201556969501?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D9%85%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%8A%D8%AF%20%D8%B9%D9%86%20%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%D9%83%D9%85.';
      whatsapp.target = '_blank';
      whatsapp.rel = 'noreferrer';
      whatsapp.setAttribute('aria-label', 'واتساب');
      whatsapp.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.05 4.91A9.82 9.82 0 0 0 12.03 2C6.59 2 2.16 6.42 2.16 11.87c0 1.75.46 3.46 1.32 4.97L2 22l5.3-1.39a9.9 9.9 0 0 0 4.73 1.2h.01c5.44 0 9.87-4.42 9.87-9.87a9.8 9.8 0 0 0-2.86-7.03Zm-7.02 15.24h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.15.83.84-3.07-.2-.31a8.18 8.18 0 0 1-1.26-4.4c0-4.52 3.68-8.2 8.22-8.2 2.2 0 4.27.85 5.82 2.4a8.15 8.15 0 0 1 2.4 5.82c0 4.53-3.68 8.2-8.2 8.2Zm4.5-6.15c-.25-.13-1.47-.72-1.7-.8-.22-.08-.38-.12-.54.12-.16.25-.62.8-.76.97-.14.16-.28.18-.53.06-.25-.13-1.04-.38-1.98-1.2-.73-.66-1.22-1.47-1.36-1.72-.14-.25-.02-.38.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.25-.4.08-.16.04-.3-.02-.42-.06-.13-.54-1.3-.74-1.78-.2-.48-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.25-.85.83-.85 2.02 0 1.18.87 2.33 1 2.5.12.16 1.7 2.6 4.1 3.64.57.25 1.02.4 1.37.5.58.18 1.1.15 1.52.09.46-.07 1.47-.6 1.68-1.17.2-.58.2-1.07.14-1.18-.05-.11-.22-.18-.46-.3Z"/></svg>';
      floatingBar.prepend(whatsapp);
    }

    if (!floatingBar.querySelector('[data-chat-open]')) {
      const existingSupport = document.querySelector('[data-chat-open]');
      const support = existingSupport ? existingSupport.cloneNode(true) : document.createElement('button');

      if (!existingSupport) {
        support.className = 'icon-button icon-button-support';
        support.type = 'button';
        support.setAttribute('aria-label', 'الدعم الفني');
        support.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3a8 8 0 0 0-8 8v5a3 3 0 0 0 3 3h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H6a6 6 0 1 1 12 0h-2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2a3 3 0 0 1-3 3h-2a1 1 0 1 0 0 2h2a5 5 0 0 0 5-5 3 3 0 0 0 1-2v-5a8 8 0 0 0-8-8Z"/></svg>';
      }

      support.setAttribute('data-chat-open', '');
      floatingBar.appendChild(support);
    }

    if (!document.querySelector('[data-chat-widget]')) {
      const widget = document.createElement('aside');
      widget.className = 'chat-widget';
      widget.setAttribute('data-chat-widget', '');
      widget.hidden = true;
      widget.innerHTML = '<div class="chat-widget__header"><strong>دردشة الدعم</strong><button class="chat-widget__close" type="button" aria-label="إغلاق" data-chat-close>&times;</button></div><div class="chat-widget__messages" data-chat-messages><div class="chat-widget__bubble bot">مرحبًا، كيف يمكن لفريق ليدمايندز مساعدتك؟</div></div><form class="chat-widget__form" method="post" data-chat-form data-endpoint="#"><input class="input" type="text" name="message" placeholder="اكتب رسالتك..." required><button class="button button-primary" type="submit">إرسال</button></form>';
      document.body.appendChild(widget);
    }
  };

  ensureFloatingContacts();

  const chatWidget = document.querySelector('[data-chat-widget]');
  const openChatButtons = document.querySelectorAll('[data-chat-open]');
  const closeChat = document.querySelector('[data-chat-close]');
  const chatForm = document.querySelector('[data-chat-form]');
  const chatMessages = document.querySelector('[data-chat-messages]');

  openChatButtons.forEach((openChat) => {
    openChat.addEventListener('click', () => {
      if (chatWidget) {
        chatWidget.hidden = false;
      }
    });
  });

  closeChat?.addEventListener('click', () => {
    if (chatWidget) {
      chatWidget.hidden = true;
    }
  });

  chatForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(chatForm);
    const message = String(formData.get('message') || '').trim();

    if (!message || !chatMessages) {
      return;
    }

    chatMessages.insertAdjacentHTML('beforeend', '<div class="chat-widget__bubble user">' + message + '</div>');
    chatForm.reset();

    try {
      const response = await fetch(chatForm.dataset.endpoint || '../api/chat.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          csrf_token: formData.get('_csrf_token'),
        }),
      });

      const payload = await response.json();
      chatMessages.insertAdjacentHTML('beforeend', '<div class="chat-widget__bubble bot">' + (payload.reply || 'Thanks! Our team will get back to you soon.') + '</div>');
    } catch (error) {
      chatMessages.insertAdjacentHTML('beforeend', '<div class="chat-widget__bubble bot">Thanks! Our team will get back to you soon.</div>');
    }

    chatMessages.scrollTop = chatMessages.scrollHeight;
  });
});
