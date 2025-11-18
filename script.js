// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== Change Navbar Background on Scroll =====
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ===== Scroll Animation for Sections =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.2
});

document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// ===== Back to Top Button =====
const topBtn = document.createElement('button');
topBtn.innerText = '⬆';
topBtn.classList.add('top-btn');
document.body.appendChild(topBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    topBtn.classList.add('visible');
  } else {
    topBtn.classList.remove('visible');
  }
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================
// Footer Date & Copyright
// =========================
const yearSpan = document.getElementById('currentYear');
const lastModifiedSpan = document.getElementById('lastModified');

// current year
const today = new Date();
yearSpan.textContent = today.getFullYear();