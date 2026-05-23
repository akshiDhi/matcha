/* ── matcha girlie — app.js ────────────────────────────── */

const STORAGE_KEY = 'matcha-girlie-tins';

let tins = load();
let selectedRating = 0;
let currentSort = 'recent';

/* ── persistence ─────────────────────────────────────────*/
function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tins));
}

/* ── star picker ─────────────────────────────────────────*/
const starBtns = document.querySelectorAll('#star-picker .star');

starBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    selectedRating = +btn.dataset.v;
    renderStarPicker();
  });
  btn.addEventListener('mouseenter', () => hoverStars(+btn.dataset.v));
  btn.addEventListener('mouseleave', renderStarPicker);
});

function hoverStars(n) {
  starBtns.forEach(b => {
    b.classList.toggle('hover', +b.dataset.v <= n);
    b.classList.remove('active');
  });
}

function renderStarPicker() {
  starBtns.forEach(b => {
    b.classList.remove('hover');
    b.classList.toggle('active', +b.dataset.v <= selectedRating);
  });
}

/* ── add tin ─────────────────────────────────────────────*/
document.getElementById('add-btn').addEventListener('click', addTin);
document.getElementById('tin-name').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTin();
});

function addTin() {
  const name  = document.getElementById('tin-name').value.trim();
  const grade = document.getElementById('tin-grade').value;
  const notes = document.getElementById('tin-notes').value.trim();

  if (!name) {
    document.getElementById('tin-name').focus();
    shake(document.getElementById('tin-name'));
    return;
  }
  if (!selectedRating) {
    shake(document.getElementById('star-picker'));
    return;
  }

  tins.unshift({
    id: Date.now(),
    name,
    grade: grade || null,
    notes: notes || null,
    rating: selectedRating,
  });
  save();

  document.getElementById('tin-name').value = '';
  document.getElementById('tin-grade').value = '';
  document.getElementById('tin-notes').value = '';
  selectedRating = 0;
  renderStarPicker();
  render();
}

function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.35s ease';
  el.addEventListener('animationend', () => el.style.animation = '', { once: true });
}

/* ── sort ─────────────────────────────────────────────── */
document.querySelectorAll('.sort-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentSort = btn.dataset.sort;
    document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

function sorted() {
  const c = [...tins];
  if (currentSort === 'rating') c.sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name));
  else if (currentSort === 'name') c.sort((a, b) => a.name.localeCompare(b.name));
  return c;
}

/* ── delete ──────────────────────────────────────────────*/
function deleteTin(id) {
  tins = tins.filter(t => t.id !== id);
  save();
  render();
}

/* ── render ──────────────────────────────────────────────*/
function render() {
  renderStats();
  renderGrid();
}

function renderStats() {
  document.getElementById('stat-total').textContent = tins.length || '0';

  if (tins.length === 0) {
    document.getElementById('stat-avg').textContent = '—';
    document.getElementById('stat-fav').textContent = '—';
    return;
  }

  const avg = (tins.reduce((s, t) => s + t.rating, 0) / tins.length).toFixed(1);
  document.getElementById('stat-avg').textContent = avg + ' / 5';

  const top = [...tins].sort((a, b) => b.rating - a.rating)[0];
  const favEl = document.getElementById('stat-fav');
  favEl.textContent = top.name.length > 18 ? top.name.slice(0, 17) + '…' : top.name;
}

function renderGrid() {
  const grid  = document.getElementById('tin-grid');
  const empty = document.getElementById('empty-state');

  if (tins.length === 0) {
    grid.innerHTML = '';
    empty.classList.add('visible');
    return;
  }

  empty.classList.remove('visible');
  grid.innerHTML = sorted().map(t => cardHTML(t)).join('');

  grid.querySelectorAll('.tin-del').forEach(btn => {
    btn.addEventListener('click', () => deleteTin(+btn.dataset.id));
  });
}

function cardHTML(t) {
  const stars = [1,2,3,4,5].map(n =>
    `<span class="tin-star${n <= t.rating ? ' lit' : ''}">★</span>`
  ).join('');

  const gradeTag = t.grade
    ? `<span class="tin-grade grade-${t.grade}">${t.grade}</span><br/>`
    : '';

  const notesTag = t.notes
    ? `<p class="tin-notes">${esc(t.notes)}</p>`
    : '';

  return `
    <article class="tin-card" data-grade="${t.grade || ''}" data-id="${t.id}">
      <div class="tin-card-top">
        <h3 class="tin-name">${esc(t.name)}</h3>
        <button class="tin-del" data-id="${t.id}" aria-label="Remove ${esc(t.name)}">✕</button>
      </div>
      <div class="tin-stars" aria-label="${t.rating} out of 5">${stars}</div>
      ${gradeTag}
      ${notesTag}
    </article>
  `;
}

function esc(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ── shake keyframe ──────────────────────────────────────*/
const style = document.createElement('style');
style.textContent = `
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}`;
document.head.appendChild(style);

/* ── init ────────────────────────────────────────────────*/
render();
