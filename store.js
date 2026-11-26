const controls = document.querySelector('.controls');
const search = controls.querySelector('input');
const filters = [...controls.querySelectorAll('button')];
const cards = [...document.querySelectorAll('.card')];
const empty = document.querySelector('#empty');
const results = document.querySelector('#results');
let category = 'All books';
function normalize(value) {
  return value.toLowerCase().replace(/[’']/g, '').trim();
}
function updateCollection() {
  const query = normalize(search.value);
  let count = 0;
  for (const card of cards) {
    const title = card.querySelector('strong').textContent;
    const author = card.querySelector('.author').textContent;
    card.hidden = (category !== 'All books' && category !== card.dataset.category)
      || !normalize(title + ' ' + author).includes(query);
    if (!card.hidden) count++;
  }
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.textContent === category)));
  empty.hidden = count !== 0;
  results.textContent = count + (count === 1 ? ' book shown' : ' books shown');
}
filters.forEach(button => button.addEventListener('click', () => {
  category = button.textContent;
  updateCollection();
}));
search.addEventListener('input', updateCollection);
empty.querySelector('button').addEventListener('click', () => {
  search.value = '';
  category = 'All books';
  updateCollection();
  search.focus();
});
controls.hidden = false;
