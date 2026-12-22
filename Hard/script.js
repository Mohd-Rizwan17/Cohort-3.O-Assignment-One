const hero = document.querySelector('#hero-image');
const thumbs = [...document.querySelectorAll('.thumb')];
const swatches = [...document.querySelectorAll('.swatch')];
const bag = document.querySelector('.bag-count');
const bagButton = document.querySelector('.bag-button');
const addButton = document.querySelector('.add-button');
const notice = document.querySelector('.notice');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
const selectedColor = document.querySelector('.selected-color');

let timer;
let selected = 'Olive';
const BAG_KEY = 'loome-cotton-scarf-bag-count';
let count = 0;
try { count = Math.max(0, Number(localStorage.getItem(BAG_KEY)) || 0); } catch (_) {}
bag.textContent = count;
bagButton.setAttribute('aria-label', `Shopping bag, ${count} items`);

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => notice.classList.remove('show'), 2400);
}

thumbs.forEach(button => {
  button.addEventListener('click', () => {
    const nextImage = button.dataset.image;
    if (!nextImage) return;
    hero.style.opacity = '.35';
    const image = new Image();
    image.onload = () => {
      hero.src = nextImage;
      hero.style.opacity = '1';
    };
    image.onerror = () => {
      hero.style.opacity = '1';
      showNotice('This product photo could not be loaded.');
    };
    image.src = nextImage;
    thumbs.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
  });
});

swatches.forEach(button => {
  button.addEventListener('click', () => {
    selected = button.dataset.color;
    swatches.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    selectedColor.textContent = selected;
    showNotice(`${selected} selected`);
  });
});

addButton.addEventListener('click', () => {
  count += 1;
  bag.textContent = count;
  bagButton.setAttribute('aria-label', `Shopping bag, ${count} items`);
  try { localStorage.setItem(BAG_KEY, String(count)); } catch (_) {}
  showNotice(`${selected} cotton twill scarf added to your bag · ${count} total`);
});

bagButton.addEventListener('click', () => {
  showNotice(count ? `Your bag has ${count} item${count === 1 ? '' : 's'}.` : 'Your bag is empty. Add a scarf to get started.');
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    menuButton.focus();
  }
});