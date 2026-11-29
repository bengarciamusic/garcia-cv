(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelectorAll('.nav-links a');

  // Header background once you scroll past the top
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const setMenu = (open) => {
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('nav-open')));
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Highlight the nav link for the section in view
  const byId = {};
  links.forEach((a) => (byId[a.getAttribute('href').slice(1)] = a));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && byId[e.target.id]) {
        links.forEach((a) => a.classList.remove('active'));
        byId[e.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(byId).forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  // Gentle fade-in on scroll
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

  // CV / Résumé switcher
  const tabs = document.querySelectorAll('.tabs [role="tab"]');
  const frame = document.getElementById('cv-iframe');
  const openBtn = document.getElementById('cv-open');
  const dlBtn = document.getElementById('cv-download');
  const desc = document.getElementById('cv-desc');
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    const doc = tab.dataset.doc;
    frame.src = doc + '#view=FitH';
    frame.title = 'Benjamin Garcia — ' + tab.textContent.trim() + ' (PDF)';
    openBtn.href = doc;
    dlBtn.href = doc;
    desc.textContent = tab.dataset.desc;
  }));

  // Gallery lightbox
  const box = document.getElementById('lightbox');
  const boxImg = box.querySelector('img');
  document.querySelectorAll('.gallery button').forEach((btn) => btn.addEventListener('click', () => {
    const img = btn.querySelector('img');
    boxImg.src = img.src;
    boxImg.alt = img.alt;
    box.showModal();
  }));
  box.addEventListener('click', (e) => { if (e.target !== boxImg) box.close(); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
