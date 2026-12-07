// Remove the former issue-date suffix from the journal wordmark without changing its layout.
document.querySelector('.wordmark').textContent = 'REFLECTIVE JOURNAL';

// Image files stay in their uploaded folders. Unit 03 image paths use the exact uploaded filenames.
const imageFiles = {
  'unit01-shadow-wood': 'Unit 01/木地板光影.png',
  'unit01-window-curtain': 'Unit 01/窗簾.png',
  'unit01-painting': 'Unit 01/繪畫.png',
  'unit01-photographic-plate': 'Unit 01/攝影.png',
  'unit02-cyanotype': 'Unit 02/Cyanotype.jpg',
  'unit02-james-turrell': 'Unit 02/James Turrell.png',
  'unit03-zoetrope': 'Unit 03/Zoetrope.png',
  'unit03-akinori-goto-01': 'Unit 03/Akinori Goto 01.png',
  'unit03-akinori-goto-02': 'Unit 03/Akinori Goto 02.png',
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

// Five-stage "What Is Art?" journey timeline, generated consistently on the cover and every unit.
const timelineStages = [
  ['First Encounter', '初識'],
  ['First Exploration', '初探'],
  ['Searching', '求索'],
  ['Realisation', '體悟'],
  ['Beyond', '延展']
];
const timelineStyle = document.createElement('style');
timelineStyle.textContent = `
.page{position:relative}
.question-timeline{position:absolute;z-index:2;right:20px;top:118px;width:174px;color:var(--ink,#343632)}
.chapter-04 .question-timeline{
  position:absolute;
  top:118px;
  right:0;
  left:auto;
  width:174px;
  margin:0;
  transform:translateX(0);
}
.question-timeline-heading{margin:0 0 18px;font:400 18px/1.2 var(--serif,Georgia,serif)}
.question-timeline-subtitle{margin:0 0 20px;color:var(--muted,#85847E);font:10px/1.6 var(--sans,Arial,sans-serif)}
.question-timeline-list{position:relative;list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:15px}
.question-timeline-list:before,.question-timeline-list:after{content:"";position:absolute;left:6px;top:8px;width:1px;height:calc(100% - 16px);background:#dedbd4}
.question-timeline-list:after{height:calc((100% - 16px)*var(--timeline-progress,0));background:#343632;transform:scaleY(1);transform-origin:top;transition:height .65s ease}
.question-timeline-stage{position:relative;display:grid;grid-template-columns:14px 1fr;gap:10px;align-items:start;min-height:36px}
.question-timeline-marker{position:relative;z-index:1;display:block;width:13px;height:13px;margin-top:3px;border:1px solid #c9c8c1;border-radius:50%;background:var(--ivory,#F7F5F0);transition:background .45s ease,border-color .45s ease,transform .4s ease}
.question-timeline-labels{display:flex;flex-direction:column;gap:1px;opacity:.72;transition:opacity .35s ease}
.question-timeline-en{font:400 11px/1.4 var(--sans,Arial,sans-serif);color:#72736d;transition:color .35s ease,font-weight .35s ease}
.question-timeline-zh{font:10px/1.4 var(--sans,Arial,sans-serif);color:#a09f98}
.question-timeline-stage.is-complete .question-timeline-marker,.question-timeline-stage.is-current .question-timeline-marker{background:#343632;border-color:#343632}
.question-timeline-stage.is-current .question-timeline-marker{animation:timeline-activate .58s ease both}
.question-timeline-stage.is-current .question-timeline-labels{opacity:1;animation:timeline-label-in .55s ease both}
.question-timeline-stage.is-current .question-timeline-en{color:#343632;font-weight:600}
.question-timeline-stage.is-complete .question-timeline-en{color:#50514b}
@keyframes timeline-activate{0%{transform:scale(.82);background:var(--ivory,#F7F5F0)}65%{transform:scale(1.16)}100%{transform:scale(1)}}
@keyframes timeline-label-in{from{opacity:.45;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
.cover-page .question-timeline{position:relative;top:auto;right:auto;width:100%;margin:0 0 25px;padding:17px 0 21px;border-top:1px solid var(--line,#d9d6ce);border-bottom:1px solid var(--line,#d9d6ce)}
.cover-page .question-timeline-heading{margin-bottom:5px;font-size:16px}
.cover-page .question-timeline-subtitle{margin-bottom:14px}
.cover-page .question-timeline-list{flex-direction:row;gap:0;justify-content:space-between}
.cover-page .question-timeline-list:before,.cover-page .question-timeline-list:after{left:6px;right:calc(20% - 6px);top:7px;width:auto;height:1px}
.cover-page .question-timeline-list:after{width:calc((100% - 24px)*var(--timeline-progress,0));height:1px;max-width:calc(100% - 24px);transition:width .65s ease}
.cover-page .question-timeline-stage{display:flex;flex-direction:column;gap:6px;min-height:0;width:20%;}
.cover-page .question-timeline-marker{margin:1px 0 0 1px}
.cover-page .question-timeline-labels{gap:2px}
.cover-page .question-timeline-en{font-size:10px}
.cover-page .question-timeline-zh{font-size:9px}
@media(max-width:760px){.question-timeline{position:relative;top:auto;right:auto;width:auto;margin:0 0 30px;padding:15px 0 17px;border-top:1px solid var(--line,#d9d6ce);border-bottom:1px solid var(--line,#d9d6ce)}.question-timeline-heading{font-size:16px;margin-bottom:4px}.question-timeline-subtitle{font-size:9px;margin-bottom:13px}.question-timeline-list{display:flex;flex-direction:row;gap:0;justify-content:space-between}.question-timeline-list:before,.question-timeline-list:after{left:6px;right:calc(20% - 6px);top:7px;width:auto;height:1px}.question-timeline-list:after{width:calc((100% - 24px)*var(--timeline-progress,0));height:1px;max-width:calc(100% - 24px);transition:width .65s ease}.question-timeline-stage{display:flex;flex-direction:column;gap:6px;min-height:0;width:20%;}.question-timeline-marker{margin:1px 0 0 1px}.question-timeline-labels{gap:2px}.question-timeline-en{font-size:clamp(7px,2.1vw,10px);line-height:1.3}.question-timeline-zh{font-size:9px}.cover-page .question-timeline{margin-bottom:20px}}
@media(prefers-reduced-motion:reduce){.question-timeline-marker,.question-timeline-list:after,.question-timeline-labels{transition:none!important;animation:none!important}}
`;
document.head.append(timelineStyle);
const pages = [...document.querySelectorAll('[data-page]')];
const timelineNodes = new Map();
pages.forEach((page) => {
  const aside = document.createElement('aside');
  aside.className = 'question-timeline';
  aside.setAttribute('aria-label', 'What Is Art? — five stages of reflection');
  aside.innerHTML = '<h2 class="question-timeline-heading">What Is Art?</h2><p class="question-timeline-subtitle">Five units, five stages of reflection, one continuing question.</p>';
  const list = document.createElement('ol');
  list.className = 'question-timeline-list';
  timelineStages.forEach(([english, chinese], index) => {
    const item = document.createElement('li');
    item.className = 'question-timeline-stage';
    item.dataset.stageIndex = String(index);
    item.innerHTML = `<span class="question-timeline-marker" aria-hidden="true"></span><span class="question-timeline-labels"><span class="question-timeline-en">${String(index + 1).padStart(2, '0')} — ${english}</span><span class="question-timeline-zh" lang="zh-Hant">${chinese}</span></span>`;
    list.append(item);
  });
  aside.append(list);
  const coverLayout = page.querySelector('.cover-layout');
  const chapterHeading = page.querySelector('.chapter-heading, .quiet-heading');
  if (page.dataset.page === 'cover' && coverLayout) coverLayout.after(aside);
  else if (chapterHeading) chapterHeading.after(aside);
  else page.prepend(aside);
  timelineNodes.set(page.dataset.page, { aside, list });
});

function updateTimeline(pageId) {
  const currentIndex = pageId === 'cover' ? -1 : Number(pageId.slice(-2)) - 1;
  const timeline = timelineNodes.get(pageId);
  if (!timeline) return;
  timeline.list.style.setProperty('--timeline-progress', String(Math.max(0, currentIndex) / 4));
  timeline.list.querySelectorAll('.question-timeline-stage').forEach((stage, index) => {
    const complete = currentIndex >= 0 && index < currentIndex;
    const current = index === currentIndex;
    stage.classList.toggle('is-complete', complete);
    stage.classList.toggle('is-current', current);
    if (current) stage.setAttribute('aria-current', 'step');
    else stage.removeAttribute('aria-current');
  });
}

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
  updateTimeline(pageId);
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
