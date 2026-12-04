'use strict';

(() => {
  // Update copyright year cleanly
  const yearSpan = document.getElementById('yearSpan');
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const willOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !willOpen;
      menuToggle.setAttribute('aria-expanded', String(willOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // Interactive phone preview tabs
  const simTabs = document.querySelectorAll('[data-sim-tab]');
  const simPanels = document.querySelectorAll('[data-sim-panel]');

  simTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-sim-tab');
      simTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      simPanels.forEach((panel) => {
        const match = panel.getAttribute('data-sim-panel') === target;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
    });
  });

  // Interactive Ask Kake preview inside phone simulator
  const simPrompts = [
    {
      query: 'How much did I spend on Swiggy last month?',
      text: 'You spent \u20B94,840 across 11 orders on Swiggy last month \u2014 18% less than the month before.',
      badge: 'Exact Ledger Calculation \u00B7 11 txns',
    },
    {
      query: 'Add \u20B9180 for coffee today',
      text: 'Logged \u20B9180 under Food for Coffee today cleanly in your encrypted ledger.',
      badge: 'Conversational CRUD \u00B7 Saved Offline',
    },
    {
      query: '\u0C28\u0C3E \u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15 \u0C06\u0C30\u0C4B\u0C17\u0C4D\u0C2F \u0C38\u0C4D\u0C15\u0C4B\u0C30\u0C4D \u0C0E\u0C02\u0C24?',
      text: '\u0C2E\u0C40 Financial Health Score 84/100 (\u0C2C\u0C32\u0C02\u0C17\u0C3E \u0C09\u0C02\u0C26\u0C3F). \u0C08 \u0C28\u0C46\u0C32 \u0C2C\u0C21\u0C4D\u0C1C\u0C46\u0C1F\u0C4D \u0C2A\u0C30\u0C3F\u0C2E\u0C3F\u0C24\u0C3F\u0C32\u0C4B\u0C28\u0C47 \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C41.',
      badge: 'Telugu Support \u00B7 Local Insights',
    },
  ];

  const simChips = document.querySelectorAll('[data-prompt-index]');
  const simUserQuery = document.getElementById('simUserQuery');
  const simBotReply = document.getElementById('simBotReply');

  simChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const idx = Number(chip.getAttribute('data-prompt-index'));
      const item = simPrompts[idx];
      if (!item || !simUserQuery || !simBotReply) return;

      simChips.forEach((c) => c.classList.toggle('is-selected', c === chip));
      simUserQuery.textContent = item.query;

      const p = document.createElement('p');
      p.textContent = item.text;
      const badge = document.createElement('div');
      badge.className = 'sim-fact-badge';
      badge.textContent = item.badge;
      simBotReply.replaceChildren(p, badge);
    });
  });

  // Main Ask Kake Spotlight interactive demo cards
  const spotlightDemos = [
    {
      lead: 'Your highest Food expense in November was ',
      strong1: '\u20B91,840 at Meghana Foods',
      mid: ' on 19 Nov. Total Food spend for November stands at ',
      strong2: '\u20B96,420',
      tail: ' across 18 transactions.',
    },
    {
      lead: 'Done! Added ',
      strong1: '\u20B9420 \u00B7 Airport Cab',
      mid: ' under ',
      strong2: 'Travel',
      tail: ' to your ledger for today \u2014 works instantly with zero internet needed.',
    },
    {
      lead: 'Your weekend average is ',
      strong1: '\u20B91,120/day',
      mid: ' vs weekday average ',
      strong2: '\u20B9615/day',
      tail: '. Dining & outings account for 64% of your Saturday\u2013Sunday spending.',
    },
    {
      lead: '\u092A\u093F\u091B\u0932\u0947 \u092E\u0939\u0940\u0928\u0947 Groceries \u092A\u0930 \u0906\u092A\u0928\u0947 \u0915\u0941\u0932 ',
      strong1: '\u20B95,190',
      mid: ' (14 transactions) \u0916\u0930\u094D\u091A \u0915\u093F\u090F \u2014 \u092C\u091C\u091F ',
      strong2: '\u20B96,500',
      tail: ' \u0915\u0947 \u0905\u0902\u0926\u0930\u0964',
    },
  ];

  const demoBtns = document.querySelectorAll('[data-demo]');
  const demoResponseText = document.getElementById('demoResponseText');

  demoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-demo'));
      const data = spotlightDemos[idx];
      if (!data || !demoResponseText) return;

      demoBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      const s1 = document.createElement('strong');
      s1.textContent = data.strong1;
      const s2 = document.createElement('strong');
      s2.textContent = data.strong2;

      demoResponseText.replaceChildren(
        document.createTextNode(data.lead),
        s1,
        document.createTextNode(data.mid),
        s2,
        document.createTextNode(data.tail),
      );
    });
  });

  // Share / Copy links native dialog
  const shareDialog = document.getElementById('shareDialog');
  const pageLinkInput = document.getElementById('pageLinkInput');
  const copyStatus = document.getElementById('copyStatus');

  if (pageLinkInput) {
    pageLinkInput.value = window.location.href.split('#')[0];
  }

  const openShareModal = () => {
    if (!shareDialog) return;
    if (copyStatus) copyStatus.textContent = '';
    if (pageLinkInput) {
      pageLinkInput.value = window.location.href.split('#')[0];
    }
    if (typeof shareDialog.showModal === 'function') {
      shareDialog.showModal();
    }
  };

  ['openShareBtn', 'mobileShareBtn', 'footerShareBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => {
        if (mobileDrawer && !mobileDrawer.hidden && menuToggle) {
          mobileDrawer.hidden = true;
          menuToggle.setAttribute('aria-expanded', 'false');
        }
        openShareModal();
      });
    }
  });

  const closeDialogBtn = document.getElementById('closeDialogBtn');
  if (closeDialogBtn && shareDialog) {
    closeDialogBtn.addEventListener('click', () => shareDialog.close());
    shareDialog.addEventListener('click', (event) => {
      if (event.target === shareDialog) {
        shareDialog.close();
      }
    });
  }

  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-copy-target');
      const input = targetId ? document.getElementById(targetId) : null;
      if (!input) return;
      try {
        await navigator.clipboard.writeText(input.value);
        if (copyStatus) copyStatus.textContent = 'Copied to clipboard!';
      } catch {
        input.select();
        document.execCommand('copy');
        if (copyStatus) copyStatus.textContent = 'Link selected and copied!';
      }
    });
  });

  // Reveal on scroll with graceful fallback
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  // Mobile sticky CTA visibility after hero scroll
  const stickyCta = document.getElementById('mobileStickyCta');
  const heroSection = document.querySelector('.hero');
  if (stickyCta && heroSection && 'IntersectionObserver' in window) {
    const stickyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          stickyCta.classList.toggle('is-visible', show);
          stickyCta.setAttribute('aria-hidden', String(!show));
        });
      },
      { threshold: 0 },
    );
    stickyObserver.observe(heroSection);
  }
})();
