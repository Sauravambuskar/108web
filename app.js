const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) { closeMenu(); menuButton.focus(); }
});
window.matchMedia('(min-width: 821px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const photos = [...document.querySelectorAll('.gallery-item')];
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
let currentPhoto = 0;
function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const photo = photos[currentPhoto];
  lightboxImage.src = photo.dataset.image;
  lightboxImage.alt = photo.querySelector('img').alt;
  document.querySelector('#lightbox-caption').textContent = `${photo.dataset.caption} · ${currentPhoto + 1} / ${photos.length}`;
}
photos.forEach((photo, index) => photo.addEventListener('click', () => {
  showPhoto(index);
  lightbox.showModal();
  document.body.classList.add('modal-open');
}));
document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
document.querySelector('#photo-prev').addEventListener('click', () => showPhoto(currentPhoto - 1));
document.querySelector('#photo-next').addEventListener('click', () => showPhoto(currentPhoto + 1));
lightbox.addEventListener('close', () => document.body.classList.remove('modal-open'));
lightbox.addEventListener('click', event => { if (event.target === lightbox) { const rect = lightbox.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close(); } });
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(currentPhoto - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(currentPhoto + 1); }
});
let statusTimer;
const visitTabs = [...document.querySelectorAll('.visit-tabs [role="tab"]')];
function activateVisitTab(tab, focus = false) {
  visitTabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
  if (focus) tab.focus();
}
visitTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateVisitTab(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % visitTabs.length;
    if (event.key === 'ArrowLeft') next = (index + visitTabs.length - 1) % visitTabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = visitTabs.length - 1;
    if (next !== undefined) { event.preventDefault(); activateVisitTab(visitTabs[next], true); }
  });
});
const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach(link => {
      const active = link.hash === '#' + entry.target.id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

const whatsappClickKey = 'bhaktivihar-whatsapp-clicks';
const officeNumber = document.querySelector('.footer-number').textContent.trim();
let whatsappClicks = 0;

document.querySelector('.whatsapp-button').addEventListener('click', () => {
  let clickCount = whatsappClicks + 1;
  try {
    const storedCount = Number(localStorage.getItem(whatsappClickKey));
    clickCount = Math.max(whatsappClicks, storedCount || 0) + 1;
    localStorage.setItem(whatsappClickKey, String(clickCount));
  } catch {
    // Keep counting on this page if the browser blocks storage.
  }
  whatsappClicks = clickCount;

  const initialClicks = 12;
  if (clickCount <= initialClicks || (clickCount - initialClicks) % 5 === 0) {
    window.open(`https://wa.me/91${officeNumber}`, '_blank', 'noopener,noreferrer');
  }
});

document.querySelector('#save-visit').addEventListener('click', () => {
  const details = 'SHRI 108 PARSHWANATH BHAKTIVIHAR JAIN SHWETAMBAR TIRTH\n\nAddress: Bhaktinagar, Highway Road, Shankheshwar, Patan, Gujarat 384246, India\n\nBefore travelling: Confirm current darshan times, room availability and meal arrangements with the office. A saved visit note is not a booking.\n\nDirections: https://www.google.com/maps/search/?api=1&query=108+Parshwanath+Bhaktivihar+Jain+Shwetambar+Tirth+Shankheshwar\n\nJai Jinendra.';
  const url = URL.createObjectURL(new Blob([details], { type: 'text/plain;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Bhaktivihar-visit-details.txt';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  const status = document.querySelector('#status');
  status.textContent = 'Your visit details are ready to download.';
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { status.textContent = ''; }, 4500);
});
