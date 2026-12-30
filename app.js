// 1. Preloader: hide cleanly on load without blocking navigation
const preloader = document.getElementById('preloader');
if (preloader) {
  preloader.style.display = 'none';
  preloader.classList.add('slide-out');
}

// 2. Navbar scroll effect
function handleNavbarScroll() {
  const navbar = document.getElementById('navbar');
  const hasDarkHero = document.getElementById('hero');
  if (!navbar) return;
  if (window.scrollY > 50 || !hasDarkHero) {
    navbar.classList.add('nav-scrolled');
  } else {
    navbar.classList.remove('nav-scrolled');
  }
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });
window.addEventListener('DOMContentLoaded', handleNavbarScroll);

// 3. Scroll reveal animation (never leave near-fold content stuck hidden)
const revealEls = document.querySelectorAll('.reveal');
const showEl = el => el.classList.add('visible');

const revealVisibleNow = () => {
  const cutoff = (window.innerHeight || 900) + 180;
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < cutoff) showEl(el);
  });
};

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        showEl(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 220px 0px' });
  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(showEl);
}

window.addEventListener('scroll', revealVisibleNow, { passive: true });
window.addEventListener('DOMContentLoaded', revealVisibleNow);
window.addEventListener('load', revealVisibleNow);
setTimeout(revealVisibleNow, 80);

// 4. 3D card tilt micro-interaction (desktop pointers only)
if (!window.matchMedia || window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.service-card, .project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const rotateX = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -4;
      const rotateY = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 4;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
      card.style.transition = 'none';
      card.style.zIndex = '10';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.45s ease';
      card.style.zIndex = '1';
    });
  });
}

// 5. Fullscreen side menu
const menuBtn = document.getElementById('menu-btn');
const panelClose = document.getElementById('panel-close');
const sidePanel = document.getElementById('side-panel');
const panelOverlay = document.getElementById('panel-overlay');

function openPanel() {
  if (!sidePanel || !panelOverlay) return;
  sidePanel.classList.add('open');
  panelOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePanel() {
  if (!sidePanel || !panelOverlay) return;
  sidePanel.classList.remove('open');
  panelOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (menuBtn) menuBtn.addEventListener('click', openPanel);
if (panelClose) panelClose.addEventListener('click', closePanel);
if (panelOverlay) panelOverlay.addEventListener('click', closePanel);
document.querySelectorAll('.full-nav a').forEach(link => {
  link.addEventListener('click', () => closePanel());
});

// 6. Featured Work slider
const featuredProjects = [
  {
    title: 'NodeSim',
    desc: 'Professional SPICE circuit simulation directly in your browser—powered by ngspice WebAssembly with transient, DC, and AC waveform probing.',
    tags: ['ngspice WASM', 'Simulations', 'Hardware'],
    link: 'work-nodesim.html',
    img: 'images/nodesim.png'
  },
  {
    title: 'GateMeld',
    desc: 'Zero-login browser digital logic simulator & offline PWA with Custom ICs, K-Map minimizer, 30 lab challenges, waveform analyzer, and Verilog export.',
    tags: ['Digital Logic', 'K-Map & Verilog', 'Offline PWA'],
    link: 'work-gatemeld.html',
    img: 'images/gatemeld.png'
  },
  {
    title: 'Gateonix',
    desc: 'University-adopted digital logic simulator scaled to 2,000+ active engineering students at SRMIST with gate-level visualization.',
    tags: ['Digital Logic', '2,000+ Students', 'EdTech'],
    link: 'work-gateonix.html',
    img: 'images/gateonix.png'
  },
  {
    title: 'Digital Lab',
    desc: 'Next-Gen Electric Circuits Lab Simulator—a real-time interactive simulation environment built for students to design and probe circuits.',
    tags: ['Circuits', 'Interactive', 'EdTech'],
    link: 'work-digital-lab.html',
    img: 'images/digital_lab.jpg'
  },
  {
    title: 'V-Lab',
    desc: 'Full-stack virtual laboratory designed for Electrical and Electronics Engineering (EEE) students to test physical sensors and bridge circuits.',
    tags: ['Virtual Lab', 'Simulation', 'EEE'],
    link: 'work-vlab.html',
    img: 'images/vlab.jpg'
  }
];

let currentProjectIdx = 0;
const titleEl = document.querySelector('.work-title');
const descEl = document.querySelector('.work-desc');
const tagsEl = document.querySelector('.work-tags');
const linkEl = document.querySelector('.work-link');
const imgEl = document.querySelector('.work-mockup-img');
const demoContainer = document.getElementById('nodesim-demo-container');
const sliderPrev = document.getElementById('btn-prev');
const sliderNext = document.getElementById('btn-next');

function updateSlider(index) {
  if (!titleEl) return;
  const p = featuredProjects[index];
  const leftSide = document.querySelector('.work-left > div:first-child');
  const rightSide = demoContainer;

  if (leftSide) { leftSide.style.transition = 'opacity 0.18s ease'; leftSide.style.opacity = 0; }
  if (rightSide) { rightSide.style.transition = 'opacity 0.18s ease'; rightSide.style.opacity = 0; }

  setTimeout(() => {
    titleEl.textContent = p.title;
    descEl.textContent = p.desc;
    if (linkEl) linkEl.href = p.link;
    if (imgEl) {
      imgEl.src = p.img;
      imgEl.alt = p.title + ' Screenshot';
    }
    if (tagsEl) {
      tagsEl.replaceChildren(...p.tags.map(t => {
        const s = document.createElement('span');
        s.className = 'work-tag';
        s.textContent = t;
        return s;
      }));
    }
    if (leftSide) leftSide.style.opacity = 1;
    if (rightSide) rightSide.style.opacity = 1;
  }, 180);
}

if (sliderPrev && sliderNext) {
  sliderPrev.addEventListener('click', () => {
    currentProjectIdx = (currentProjectIdx - 1 + featuredProjects.length) % featuredProjects.length;
    updateSlider(currentProjectIdx);
  });
  sliderNext.addEventListener('click', () => {
    currentProjectIdx = (currentProjectIdx + 1) % featuredProjects.length;
    updateSlider(currentProjectIdx);
  });
}
if (demoContainer) {
  demoContainer.addEventListener('click', () => {
    window.location.href = featuredProjects[currentProjectIdx].link;
  });
}

// 7. Booking / Project Inquiry modal (shared cleanly without hijacking mailto links)
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('booking-modal');
  const overlay = document.getElementById('booking-modal-overlay');
  const closeBtn = document.getElementById('booking-close');
  const form = document.getElementById('booking-form');
  const formContainer = document.getElementById('booking-form-container');
  const successMsg = document.getElementById('booking-success');

  if (!modal || !form) return;

  const step1 = document.getElementById('booking-step-1');
  const step2 = document.getElementById('booking-step-2');
  const btnNext = document.getElementById('btn-next-step');
  const btnPrev = document.getElementById('btn-prev-step');
  const btnConfirm = document.getElementById('btn-confirm-booking');
  const dateInput = document.getElementById('booking_date_input');
  const timeInput = document.getElementById('booking_time_input');
  const selectionText = document.getElementById('booking-selection');

  let currentMonth = new Date().getMonth();
  let currentYear = new Date().getFullYear();
  let selectedFullDate = null;

  const updateConfirmBtn = () => {
    if (!dateInput || !timeInput || !selectionText || !btnConfirm) return;
    if (dateInput.value && timeInput.value) {
      selectionText.innerHTML = '';
      const dSpan = document.createElement('span');
      dSpan.style.color = 'var(--black)';
      dSpan.textContent = dateInput.value;
      const tSpan = document.createElement('span');
      tSpan.style.color = 'var(--black)';
      tSpan.textContent = timeInput.value;
      selectionText.append(dSpan, ' at ', tSpan);
      btnConfirm.style.opacity = '1';
      btnConfirm.style.pointerEvents = 'all';
      btnConfirm.style.background = 'var(--purple)';
    } else {
      selectionText.textContent = 'No time selected';
      btnConfirm.style.opacity = '0.5';
      btnConfirm.style.pointerEvents = 'none';
      btnConfirm.style.background = 'var(--black)';
    }
  };

  const generateTimes = () => {
    const grid = document.getElementById('booking-times-grid');
    if (!grid) return;
    const times = ['09:00 AM', '09:30 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:30 PM', '04:00 PM'];
    grid.replaceChildren(...times.map(t => {
      const pill = document.createElement('div');
      pill.className = 'booking-time-pill';
      pill.dataset.time = t;
      pill.textContent = t;
      pill.addEventListener('click', () => {
        grid.querySelectorAll('.booking-time-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        timeInput.value = t;
        updateConfirmBtn();
      });
      return pill;
    }));
  };

  const generateCalendar = () => {
    const grid = document.getElementById('dc-grid');
    const title = document.getElementById('dc-month-year');
    if (!grid || !title) return;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    title.textContent = `${months[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
    let startDay = firstDay - 1;
    if (startDay === -1) startDay = 6;

    const nodes = [];
    for (let i = startDay - 1; i >= 0; i--) {
      const d = document.createElement('div');
      d.className = 'dc-day faded';
      d.textContent = String(daysInPrevMonth - i);
      nodes.push(d);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 1; i <= daysInMonth; i++) {
      const cellDate = new Date(currentYear, currentMonth, i);
      const fullDateStr = cellDate.toDateString();
      const d = document.createElement('div');
      d.className = 'dc-day current-month' + (cellDate < today ? ' faded' : '') + (selectedFullDate === fullDateStr ? ' active' : '');
      d.dataset.date = fullDateStr;
      d.textContent = String(i);
      if (cellDate >= today) {
        d.addEventListener('click', () => {
          grid.querySelectorAll('.dc-day').forEach(x => x.classList.remove('active'));
          d.classList.add('active');
          selectedFullDate = fullDateStr;
          dateInput.value = fullDateStr;
          const lbl = document.getElementById('selected-date-label');
          if (lbl) lbl.textContent = fullDateStr;
          timeInput.value = '';
          updateConfirmBtn();
          generateTimes();
          const timesWrap = document.getElementById('booking-times');
          if (timesWrap) timesWrap.style.display = 'block';
        });
      }
      nodes.push(d);
    }

    const remainingCells = 42 - (startDay + daysInMonth);
    for (let i = 1; i <= remainingCells; i++) {
      const d = document.createElement('div');
      d.className = 'dc-day faded';
      d.textContent = String(i);
      nodes.push(d);
    }
    grid.replaceChildren(...nodes);
  };

  const closeModal = () => {
    modal.classList.remove('active');
    setTimeout(() => {
      if (formContainer) formContainer.style.display = 'block';
      if (successMsg) successMsg.style.display = 'none';
      if (step1) step1.style.display = 'block';
      if (step2) step2.style.display = 'none';
      form.reset();
      const timesWrap = document.getElementById('booking-times');
      if (timesWrap) timesWrap.style.display = 'none';
      if (dateInput) dateInput.value = '';
      if (timeInput) timeInput.value = '';
      selectedFullDate = null;
      updateConfirmBtn();
    }, 350);
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closePanel();
      if (modal.classList.contains('active')) closeModal();
    }
  });

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (step1) step1.style.display = 'none';
      if (step2) step2.style.display = 'block';
      generateCalendar();
    });
  }
  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      if (step2) step2.style.display = 'none';
      if (step1) step1.style.display = 'block';
    });
  }

  const dcPrev = document.getElementById('dc-prev');
  const dcNext = document.getElementById('dc-next');
  if (dcPrev) dcPrev.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    generateCalendar();
  });
  if (dcNext) dcNext.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    generateCalendar();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!btnConfirm) return;
    btnConfirm.textContent = 'Booking...';
    btnConfirm.style.opacity = '0.7';
    btnConfirm.style.pointerEvents = 'none';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(res => {
        if (!res.ok) throw new Error('Request failed');
        if (formContainer) formContainer.style.display = 'none';
        if (successMsg) successMsg.style.display = 'block';
      })
      .catch(() => {
        btnConfirm.textContent = 'Confirm Booking ✓';
        btnConfirm.style.opacity = '1';
        btnConfirm.style.pointerEvents = 'all';
      });
  });

  document.querySelectorAll('[data-open-inquiry]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      modal.classList.add('active');
    });
  });
});
