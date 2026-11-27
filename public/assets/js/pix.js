(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Scroll reveal
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }),
      { threshold: 0.12 },
    );
    items.forEach((el) => io.observe(el));
  }

  // Works filter: a button's data-filter lists one or more categories ("all" shows everything)
  document.querySelectorAll('.filter-tabs').forEach((bar) => {
    const buttons = bar.querySelectorAll('button[data-filter]');
    const cards = document.querySelectorAll('.works-main .card[data-cat]');
    const empty = document.querySelector('.works-empty');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        const keys = btn.dataset.filter.split(' ');
        let shown = 0;
        cards.forEach((card) => {
          const show = keys.includes('all') || keys.includes(card.dataset.cat);
          card.hidden = !show;
          if (show) { card.classList.add('in'); shown++; }
        });
        if (empty) empty.hidden = shown > 0;
      });
    });
  });

  // Character counter (Contact page)
  const overview = document.getElementById('f-overview');
  const counter = document.getElementById('char-count');
  if (overview && counter) {
    overview.addEventListener('input', () => {
      counter.textContent = overview.value.length;
    });
  }

  // Contact form: a static host has no server, so the inquiry opens in the visitor's email app, pre-filled
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const fd = new FormData(form);
      const typeEl = form.querySelector('input[name="inquiry_type"]:checked');
      const type = typeEl ? typeEl.parentElement.textContent.trim() : 'General';
      const v = (k) => (fd.get(k) || '').toString().trim() || '-';
      const body = [
        'Inquiry Type: ' + type,
        'Name: ' + v('name'),
        'Company: ' + v('company'),
        'Email: ' + v('email'),
        'Phone: ' + v('phone'),
        'Timeline: ' + v('timeline'),
        'Budget: ' + v('budget'),
        '',
        'Project Overview:',
        v('overview'),
      ].join('\r\n');
      const subject = 'Website Inquiry: ' + type + ' - ' + v('name');
      window.location.href = 'mailto:pixfilmss@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      if (status) {
        status.hidden = false;
        status.innerHTML = 'Your email app should open with your inquiry ready. Just press <strong>Send</strong>. If nothing opened, email us at <a href="mailto:pixfilmss@gmail.com">pixfilmss@gmail.com</a> or call <a href="tel:+8801308400444">+880 1308-400444</a>.';
      }
    });
  }
})();
