const grid = document.getElementById('grid');
const search = document.getElementById('search');

let allItems = [];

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
    card.addEventListener('click', () => { window.location.href = 'experience.html?id=' + item.id;
    });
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

