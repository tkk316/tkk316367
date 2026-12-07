// Remove the former issue-date suffix from the journal wordmark without changing its layout.
document.querySelector('.wordmark').textContent = 'REFLECTIVE JOURNAL';

// Image files stay in their uploaded folders. Unit 03 has no files in the current repository tree,
// so those three image containers intentionally keep their existing designed placeholders.
const imageFiles = {
  'unit01-shadow-wood': 'Unit 01/木地板光影.png',
  'unit01-window-curtain': 'Unit 01/窗簾.png',
  'unit01-painting': 'Unit 01/繪畫.png',
  'unit01-photographic-plate': 'Unit 01/攝影.png',
  'unit02-cyanotype': 'Unit 02/Cyanotype.jpg',
  'unit02-james-turrell': 'Unit 02/James Turrell.png',
  'unit03-zoetrope': '',
  'unit03-akinori-goto-01': '',
  'unit03-akinori-goto-02': '',
  'unit05-digital-art-01': 'Unit 05/Digital Art.png',
  'unit05-digital-art-02': 'Unit 05/Digital Art2.png'
};

// Encode folder/file names but keep every URL relative to the project site.
document.querySelectorAll('[data-image]').forEach((button) => {
  const filename = imageFiles[button.dataset.image];
  if (!filename) return;
  const relativePath = filename.split('/').map(encodeURIComponent).join('/');
  const image = document.createElement('img');
  image.src = `./${relativePath}`;
  image.alt = button.getAttribute('aria-label').replace(/^Open image:\s*/i, '');
  image.loading = 'lazy';
  image.addEventListener('error', () => {
    image.remove();
    button.classList.remove('has-image');
  });
  button.append(image);
  button.classList.add('has-image');
});

const pages = [...document.querySelectorAll('[data-page]')];
const navLinks = [...document.querySelectorAll('[data-page-link]')];
const chapterNav = document.getElementById('chapter-nav');
const menuToggle = document.getElementById('menu-toggle');
const progressBar = document.getElementById('reading-progress');
const statusLabel = document.getElementById('chapter-status');
const backToTop = document.getElementById('back-to-top');
let activePage = 'cover';
let scrollTicking = false;

function setPage(pageId, updateHistory = true) {
  const page = pages.find((item) => item.dataset.page === pageId);
  if (!page) return;
  activePage = pageId;
  pages.forEach((item) => {
    const active = item === page;
    item.hidden = !active;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-hidden', String(!active));
  });
  navLinks.forEach((link) => {
    const current = link.dataset.pageLink === pageId;
    link.classList.toggle('is-current', current);
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const index = pages.findIndex((item) => item.dataset.page === pageId);
  statusLabel.textContent = pageId === 'cover' ? 'COVER / 05' : `UNIT ${String(index).padStart(2, '0')} / 05`;
  progressBar.style.width = `${(index / 5) * 100}%`;
  chapterNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  if (updateHistory && location.hash !== `#${pageId}`) history.pushState({ pageId }, '', `#${pageId}`);
  updateScrollUI();
}

navLinks.forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  setPage(link.dataset.pageLink);
}));
document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => setPage(button.dataset.go)));
window.addEventListener('popstate', () => setPage(location.hash.slice(1) || 'cover', false));
menuToggle.addEventListener('click', () => {
  const open = chapterNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

function updateScrollUI() {
  const pageIndex = pages.findIndex((page) => page.dataset.page === activePage);
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  progressBar.style.width = `${Math.min(100, ((pageIndex + fraction) / 5) * 100)}%`;
  backToTop.classList.toggle('is-visible', window.scrollY > 360);
  scrollTicking = false;
}
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollUI);
    scrollTicking = true;
  }
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
document.querySelectorAll('.image-frame').forEach((button) => button.addEventListener('click', () => {
  const image = button.querySelector('img');
  if (!image) return; // Temporary abstract placeholders are deliberately not broken image links.
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  const caption = button.closest('figure')?.querySelector('figcaption')?.textContent.trim() || '';
  lightboxCaption.textContent = caption;
  lightboxCaption.hidden = !caption;
  lightbox.showModal();
}));
document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('close', () => { lightboxImage.removeAttribute('src'); });

const likeButton = document.getElementById('like-button');
const heartBurst = document.getElementById('heart-burst');
likeButton.addEventListener('click', () => {
  const liked = likeButton.getAttribute('aria-pressed') !== 'true';
  likeButton.setAttribute('aria-pressed', String(liked));
  likeButton.textContent = liked ? 'Liked' : 'Like';
  if (!liked) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (let i = 0; i < 6; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.textContent = '♥';
    heart.style.setProperty('--drift', `${(i - 2.5) * 20 + (Math.random() * 12 - 6)}px`);
    heart.style.left = `${(i - 2.5) * 9}px`;
    if (reducedMotion) heart.style.animation = 'none';
    heartBurst.append(heart);
    window.setTimeout(() => heart.remove(), reducedMotion ? 100 : 1800);
  }
});

const initialPage = location.hash.slice(1);
setPage(pages.some((page) => page.dataset.page === initialPage) ? initialPage : 'cover', false);
