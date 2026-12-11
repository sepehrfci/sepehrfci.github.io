const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const themeButton = document.querySelector('.theme-toggle');
const yearNode = document.querySelector('#current-year');

if (yearNode) yearNode.textContent = new Date().getFullYear();

menuButton?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const savedTheme = localStorage.getItem('sepehr-theme');
if (savedTheme === 'dark') document.body.classList.add('dark-theme');
if (themeButton) themeButton.textContent = document.body.classList.contains('dark-theme') ? '☼' : '☾';

themeButton?.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  const theme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
  localStorage.setItem('sepehr-theme', theme);
  themeButton.textContent = theme === 'dark' ? '☼' : '☾';
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
