const filters = document.querySelector('.filters');
const filterButtons = Array.from(filters.querySelectorAll('button[data-filter]'));
const grid = document.querySelector('#project-grid');
const cards = Array.from(grid.querySelectorAll('.card'));
const status = document.querySelector('#filter-status');
const title = document.querySelector('#work-title');
const viewAll = document.querySelector('.view-work');
const featuredCount = 6;
let expanded = false;

function applyFilter(category) {
  expanded = true;
  title.textContent = 'All work';
  filters.hidden = false;
  viewAll.hidden = true;

  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }

  let visibleCount = 0;
  for (const card of cards) {
    card.hidden = category !== 'All' && !card.dataset.categories.split(' ').includes(category);
    if (!card.hidden) visibleCount++;
  }
  status.textContent = category === 'All'
    ? `Showing all ${visibleCount} projects.`
    : `Showing ${visibleCount} ${category.toLowerCase()} projects.`;
}

if (window.location.hash === '#work') {
  applyFilter('All');
} else {
  for (const card of cards.slice(featuredCount)) card.hidden = true;
  viewAll.hidden = false;
}

viewAll.addEventListener('click', () => {
  applyFilter('All');
  cards[featuredCount].querySelector('a').focus();
});

window.addEventListener('hashchange', () => {
  if (window.location.hash === '#work' && !expanded) applyFilter('All');
});

filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (button) applyFilter(button.dataset.filter);
});

grid.addEventListener('click', (event) => {
  const pill = event.target.closest('.card-tags button[data-filter]');
  if (!pill) return;
  const category = pill.dataset.filter;
  applyFilter(category);
  filterButtons.find(button => button.dataset.filter === category).focus();
});
