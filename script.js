// Interactions: nav toggle, reveal on scroll, hero typing, gallery lightbox, reservation submit mock
document.addEventListener('DOMContentLoaded', function () {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => io.observe(r));

  // Hero typing effect (simple)
  const lead = document.querySelector('.lead');
  if (lead) {
    const texts = ["Nikmati cita rasa otentik.", "Suasana hangat & ramah keluarga.", "Pesan meja sekarang — cepat dan mudah."];
    let i = 0, j = 0, forward = true;
    const speed = 40;
    function typeLoop() {
      lead.textContent = texts[i].slice(0, j);
      if (forward) {
        if (j < texts[i].length) j++; else { forward = false; setTimeout(typeLoop, 1000); return; }
      } else {
        if (j > 0) j--; else { forward = true; i = (i + 1) % texts.length; }
      }
      setTimeout(typeLoop, speed);
    }
    // start after reveal
    setTimeout(typeLoop, 900);
  }

  // Gallery lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.querySelector('.lb-image');
  const lbClose = document.querySelector('.lb-close');
  document.querySelectorAll('.gallery-grid img').forEach(img => {
    img.addEventListener('click', () => {
      const src = img.dataset.full || img.src;
      lbImage.src = src;
      lbImage.alt = img.alt || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden','false');
    });
  });
  if (lbClose) lbClose.addEventListener('click', closeLB);
  if (lightbox) lightbox.addEventListener('click', (e)=>{ if (e.target===lightbox) closeLB(); });
  function closeLB(){ lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); lbImage.src=''; }

  // Menu "Pesan" small interaction (opens reservation with prefill)
  document.querySelectorAll('.menu-card .project-link').forEach(btn => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      const item = btn.dataset.menu || '';
      const form = document.querySelector('#reservasi-form');
      if (form) {
        // scroll to form and prefill note
        const datetime = form.querySelector('input[name="datetime"]');
        const note = form.querySelector('textarea[name="note"]');
        if (note) note.value = `Pesanan: ${item} — Mohon konfirmasi ketersediaan.`;
        document.querySelector('#reservasi').scrollIntoView({behavior:'smooth'});
        // small pulse animation
        form.classList.add('pulse');
        setTimeout(()=>form.classList.remove('pulse'), 900);
      }
    });
  });

  // Reservation form submit (mock)
  const resForm = document.getElementById('reservasi-form');
  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = resForm.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Mengirim...';
      }
      // Simulate API call
      setTimeout(() => {
        alert('Terima kasih! Permintaan reservasi Anda telah dikirim. Kami akan menghubungi untuk konfirmasi.');
        resForm.reset();
        if (btn) { btn.disabled = false; btn.textContent = 'Kirim Reservasi'; }
      }, 1000);
    });
  }

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (ev)=>{
      const href = a.getAttribute('href');
      if (href.length>1) {
        ev.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({behavior:'smooth', block:'start'});
        if (nav.classList.contains('open')) nav.classList.remove('open');
      }
    });
  });
});