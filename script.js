const header = document.querySelector('.header');
const menuBtn = document.querySelector('.menu-btn');
const drawer = document.querySelector('.drawer');
const reveals = document.querySelectorAll('.reveal');
const maison = document.querySelector('.maison');

window.addEventListener('load', () => {
  setTimeout(() => document.body.classList.add('loaded'), 1000);
});

window.addEventListener('scroll', () => {
  if (maison) {
    const rect = maison.getBoundingClientRect();
    header.classList.toggle('on-light', rect.top < 80);
  }
});

menuBtn.addEventListener('click', () => {
  const open = drawer.classList.toggle('open');
  document.body.style.overflow = open ? 'hidden' : '';
});

drawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

reveals.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 5) * 0.1}s`;
  observer.observe(el);
});
