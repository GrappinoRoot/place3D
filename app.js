const grid = document.getElementById('grid');
const overlay = document.getElementById('overlay');
const frame = document.getElementById('frame');
const close = document.getElementById('close');
const search = document.getElementById('search');

let allItems = [];

function openExperience(id) {
  if (!/^[a-z0-9-]+$/.test(id)) return;
  frame.src = `experiences/${id}/index.html`;
  overlay.classList.add('open');
}

function closeOverlay() {
  overlay.classList.remove('open');
  frame.src = 'about:blank';
}

function render(items) {
  grid.innerHTML = '';
  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = item.thumbnail || '';
    img.alt = item.title;

    const meta = document.createElement('div');
    meta.className = 'meta';
    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = item.title;
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.textContent = (item.tags || [item.tag]).filter(Boolean).join(', ');
    meta.append(title, tag);

    card.append(img, meta);
    card.addEventListener('click', () => openExperience(item.id));
    grid.appendChild(card);
  });
}

fetch('./registry.json', { cache: 'no-store' })
  .then(r => r.json())
  .then(items => {
    allItems = items;
    render(items);
  });

if (search) {
  search.addEventListener('input', () => {
    const q = search.value.toLowerCase();
    const filtered = allItems.filter(i =>
      i.title.toLowerCase().includes(q) ||
      (i.tags || [i.tag]).some(t => t.toLowerCase().includes(q))
    );
    render(filtered);
  });
}

close.addEventListener('click', closeOverlay);
overlay.addEventListener('click', e => { if (e.target === overlay) closeOverlay(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOverlay(); });
