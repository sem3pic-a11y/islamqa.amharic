// script.js
// Renders categories, question lists, search, and single-answer pages
// using CATEGORIES and QUESTIONS from data.js.

function qs(sel, root = document) { return root.querySelector(sel); }
function qsa(sel, root = document) { return [...root.querySelectorAll(sel)]; }

function categoryBySlug(slug) {
  return CATEGORIES.find(c => c.slug === slug);
}

function questionsByCategory(slug) {
  return QUESTIONS.filter(q => q.category === slug);
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("am-ET", { year: "numeric", month: "long", day: "numeric" });
}

// ---------- Home page ----------
function renderCategoryGrid(target) {
  if (!target) return;
  target.innerHTML = CATEGORIES.map(c => `
    <a class="category-card" href="category.html?cat=${c.slug}">
      <span class="eyebrow">${c.eyebrow}</span>
      <h3>${c.name}</h3>
      <p>${c.description}</p>
      <div class="count">${questionsByCategory(c.slug).length} ጥያቄዎች</div>
    </a>
  `).join("");
}

function renderLatestQuestions(target, limit = 6) {
  if (!target) return;
  const latest = [...QUESTIONS]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
  target.innerHTML = renderQuestionItems(latest);
}

function renderQuestionItems(list) {
  if (!list.length) {
    return `<div class="empty-state">
      <h3>እስካሁን ምንም ጥያቄ የለም</h3>
      <p>ይዘት ሲጨመር እዚህ ይታያል።</p>
    </div>`;
  }
  return list.map(q => {
    const cat = categoryBySlug(q.category);
    return `
      <a class="question-item" href="question.html?id=${q.id}">
        <div>
          <div class="q-title">${q.title}</div>
          <div class="q-meta">${formatDate(q.date)} &middot; ${q.summary}</div>
        </div>
        <span class="tag">${cat ? cat.name : ""}</span>
      </a>
    `;
  }).join("");
}

// ---------- Category page ----------
function renderCategoryPage() {
  const params = new URLSearchParams(location.search);
  const slug = params.get("cat");
  const cat = categoryBySlug(slug);
  const titleEl = qs("#cat-title");
  const crumbEl = qs("#cat-crumb");
  const descEl = qs("#cat-desc");
  const listEl = qs("#cat-list");

  if (!cat) {
    if (titleEl) titleEl.textContent = "ምድብ አልተገኘም";
    if (crumbEl) crumbEl.textContent = "ምድብ አልተገኘም";
    if (listEl) listEl.innerHTML = renderQuestionItems([]);
    return;
  }

  if (titleEl) titleEl.textContent = cat.name;
  if (crumbEl) crumbEl.textContent = cat.name;
  if (descEl) descEl.textContent = cat.description;
  document.title = `${cat.name} — ኢስላም ጥያቄና መልስ`;
  if (listEl) listEl.innerHTML = renderQuestionItems(questionsByCategory(slug));
}

// ---------- Question / answer page ----------
function renderQuestionPage() {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const q = QUESTIONS.find(item => item.id === id);
  const card = qs("#answer-card");
  if (!card) return;

  if (!q) {
    card.innerHTML = `<div class="empty-state">
      <h3>ጥያቄው አልተገኘም</h3>
      <p>ይህ ግቤት ላይኖር ወይም ተቀይሮ ሊሆን ይችላል።</p>
    </div>`;
    return;
  }

  const cat = categoryBySlug(q.category);
  document.title = `${q.title} — ኢስላም ጥያቄና መልስ`;

  qs("#breadcrumb-cat").textContent = cat ? cat.name : "";
  qs("#breadcrumb-cat").href = cat ? `category.html?cat=${cat.slug}` : "#";

  card.innerHTML = `
    <span class="tag q-tag">${cat ? cat.name : ""}</span>
    <h1>${q.title}</h1>
    <div class="answer-body">
      ${q.answer.map(p => `<p>${p}</p>`).join("")}
    </div>
    <div class="answer-footer">የታተመበት ቀን፦ ${formatDate(q.date)}</div>
  `;
}

// ---------- Search ----------
function performSearch(term) {
  const t = term.trim().toLowerCase();
  if (!t) return [];
  return QUESTIONS.filter(q =>
    q.title.toLowerCase().includes(t) ||
    q.summary.toLowerCase().includes(t) ||
    q.answer.join(" ").toLowerCase().includes(t)
  );
}

function renderSearchPage() {
  const params = new URLSearchParams(location.search);
  const term = params.get("q") || "";
  const input = qs("#search-page-input");
  if (input) input.value = term;

  const heading = qs("#search-heading");
  const listEl = qs("#search-list");
  const results = performSearch(term);

  if (heading) {
    heading.textContent = term
      ? `ለ "${term}" ${results.length} ውጤት(ዎች)`
      : "ለመፈለግ ቃል ያስገቡ";
  }
  if (listEl) listEl.innerHTML = renderQuestionItems(results);
}

function wireSearchForms() {
  qsa("form[data-search-form]").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const input = form.querySelector("input[type=search]");
      const term = input ? input.value.trim() : "";
      window.location.href = `search.html?q=${encodeURIComponent(term)}`;
    });
  });
}

// ---------- Nav active state ----------
function markActiveNav() {
  const path = location.pathname.split("/").pop() || "index.html";
  qsa(".main-nav a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
  });
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  wireSearchForms();
  markActiveNav();

  renderCategoryGrid(qs("#home-categories"));
  renderLatestQuestions(qs("#home-latest"));
  renderCategoryPage();
  renderQuestionPage();
  renderSearchPage();
});
