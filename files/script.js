// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== HERO PARALLAX =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.backgroundPositionY = `${window.scrollY * 0.4}px`;
  }
});

// ===== FADE-IN ON SCROLL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ===== MENU TABS =====
const tabBtns = document.querySelectorAll('.tab-btn');
const menuPanels = document.querySelectorAll('.menu-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    menuPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const target = document.getElementById('panel-' + btn.dataset.tab);
    if (target) {
      target.classList.add('active');
      target.style.animation = 'none';
      target.offsetHeight; // reflow
      target.style.animation = 'fadeSlide 0.4s ease';
    }
  });
});

// ===== TESTIMONIAL CAROUSEL =====
const cards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let current = 0;
let autoTimer;

function showSlide(index) {
  cards.forEach(c => c.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  current = (index + cards.length) % cards.length;
  cards[current].classList.add('active');
  dots[current].classList.add('active');
}

function startAuto() {
  autoTimer = setInterval(() => showSlide(current + 1), 5000);
}
function resetAuto() {
  clearInterval(autoTimer);
  startAuto();
}

document.getElementById('nextBtn').addEventListener('click', () => { showSlide(current + 1); resetAuto(); });
document.getElementById('prevBtn').addEventListener('click', () => { showSlide(current - 1); resetAuto(); });
dots.forEach(dot => {
  dot.addEventListener('click', () => { showSlide(+dot.dataset.index); resetAuto(); });
});

showSlide(0);
startAuto();

// ===== RESERVATION FORM (WHATSAPP-BASED) =====
const form = document.getElementById('reservationForm');
const successMsg = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');

// Set min date to today
const dateInput = document.getElementById('res-date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';

  // Collect form data
  const name = document.getElementById('res-name').value;
  const email = document.getElementById('res-email').value;
  const phone = document.getElementById('res-phone').value;
  const guests = document.getElementById('res-guests').value;
  const date = document.getElementById('res-date').value;
  const time = document.getElementById('res-time').value;
  const notes = document.getElementById('res-notes').value;

  // Format date nicely
  const dateObj = new Date(date + 'T00:00:00');
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  // Build WhatsApp Message
  const whatsappNumber = '918333990075'; // Your new number
  const message = `*New Reservation Request* 🍷\n\n` +
                  `*Name:* ${name}\n` +
                  `*Email:* ${email}\n` +
                  `*Phone:* ${phone}\n` +
                  `*Guests:* ${guests}\n` +
                  `*Date:* ${formattedDate}\n` +
                  `*Time:* ${time}\n` +
                  (notes ? `*Notes:* ${notes}` : '');

  // Show Processing State
  submitBtn.textContent = 'Processing...';
  submitBtn.disabled = true;

  // Show success message first (The "Backend" Feel)
  setTimeout(() => {
    form.querySelectorAll('input, select, textarea, .form-row, .form-group').forEach(el => {
      el.style.display = 'none';
    });
    submitBtn.style.display = 'none';
    successMsg.classList.add('show');
    
    // Final Step: Open WhatsApp silently in a new tab after they see the success
    setTimeout(() => {
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
      
      // Update success message to tell them to hit send
      successMsg.querySelector('strong').textContent = 'Request Ready!';
      successMsg.querySelector('p').textContent = 'Please hit "Send" in the WhatsApp window to finalize your booking.';
      successMsg.querySelector('span').textContent = '✅';
    }, 1500);
  }, 1000);
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      navItems.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + section.id) {
          link.style.color = 'var(--gold)';
        }
      });
    }
  });
});

// ===== GALLERY KEYBOARD CLOSE =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  }
});
