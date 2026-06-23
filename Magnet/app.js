/* ============================================================
   REDLINE v3 — Конкурент LeoMatch | Telegram Stars монетизація
   ============================================================ */

"use strict";

/* ── Telegram WebApp ─────────────────────────────────────── */
const TG = window.Telegram?.WebApp;
if (TG) {
  TG.ready();
  TG.expand();
  TG.enableClosingConfirmation();
}

/* ── Дані профілів ───────────────────────────────────────── */
const PROFILES = [
  {
    id: "p1", name: "Аліна", age: 23, city: "Київ", distance: 3,
    goal: "Стосунки", online: true, lastSeen: null,
    photos: [
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80"
    ],
    bio: "Люблю подорожі, каву та гарні розмови. Шукаю когось, хто не боїться бути собою ☕",
    interests: ["Подорожі","Кава","Музика","Йога","Фото"],
    music: ["Indie","Lo-fi","Jazz"],
    character: ["Відкрита","Романтична","Активна"],
    voice: true, video: false,
    score: 88, boosted: false
  },
  {
    id: "p2", name: "Марія", age: 26, city: "Київ", distance: 7,
    goal: "Дружба",  online: false, lastSeen: "2 год тому",
    photos: [
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&q=80",
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80"
    ],
    bio: "Художниця, читаю книги, обожнюю котів. Шукаю цікаве спілкування 🎨",
    interests: ["Мистецтво","Книги","Коти","Кіно","Дизайн"],
    music: ["Classical","Ambient","Pop"],
    character: ["Творча","Спокійна","Інтелектуальна"],
    voice: false, video: false,
    score: 74, boosted: false
  },
  {
    id: "p3", name: "Дарина", age: 21, city: "Харків", distance: 15,
    goal: "Стосунки", online: true, lastSeen: null,
    photos: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80"
    ],
    bio: "Студентка, танцюю, люблю спорт і здоровий спосіб життя 💃",
    interests: ["Танці","Спорт","Здоров'я","Музика","Природа"],
    music: ["Pop","R&B","Electronic"],
    character: ["Енергійна","Весела","Спортивна"],
    voice: true, video: true,
    score: 91, boosted: true
  },
  {
    id: "p4", name: "Олена", age: 28, city: "Львів", distance: 22,
    goal: "Серйозні стосунки", online: false, lastSeen: "1 год тому",
    photos: [
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80",
      "https://images.unsplash.com/photo-1502767089025-6572583495b9?w=600&q=80"
    ],
    bio: "Лікар, люблю готувати та подорожувати. Шукаю серйозних стосунків 🌿",
    interests: ["Кулінарія","Подорожі","Медицина","Природа","Вино"],
    music: ["Jazz","Soul","Acoustic"],
    character: ["Серйозна","Турботлива","Розумна"],
    voice: true, video: false,
    score: 82, boosted: false
  },
  {
    id: "p5", name: "Катя", age: 24, city: "Одеса", distance: 8,
    goal: "Дружба", online: true, lastSeen: null,
    photos: [
      "https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=600&q=80",
      "https://images.unsplash.com/photo-1516726817505-f5ed825624d8?w=600&q=80"
    ],
    bio: "Блогерка, люблю море та пригоди. Завжди в пошуку нових вражень 🌊",
    interests: ["Море","Блог","Фото","Пригоди","Їжа"],
    music: ["Pop","Indie","Electronic"],
    character: ["Весела","Комунікабельна","Авантюрна"],
    voice: false, video: true,
    score: 79, boosted: false
  },
  {
    id: "p6", name: "Вікторія", age: 30, city: "Дніпро", distance: 31,
    goal: "Стосунки", online: false, lastSeen: "3 год тому",
    photos: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80"
    ],
    bio: "IT-менеджерка, люблю кіно та настільні ігри. Шукаю розумного партнера 💻",
    interests: ["IT","Кіно","Ігри","Читання","Кава"],
    music: ["Rock","Indie","Electronic"],
    character: ["Аналітична","Незалежна","Цікава"],
    voice: true, video: true,
    score: 85, boosted: false
  }
];

/* ── Продукти магазину Stars ─────────────────────────────── */
const STORE_PRODUCTS = [
  {
    id: "boost",      name: "Буст профілю",
    desc: "Ваш профіль у топі 24 год",
    icon: "🚀", bg: "rgba(255,45,85,0.15)",
    price: 50, type: "consumable", duration: 86400000
  },
  {
    id: "see_likes",  name: "Хочуть тебе",
    desc: "Побачити всіх хто лайкнув",
    icon: "👁", bg: "rgba(90,200,250,0.15)",
    price: 100, type: "subscription", period: "month"
  },
  {
    id: "superlikes", name: "10 Суперлайків",
    desc: "Пакет суперлайків",
    icon: "★", bg: "rgba(255,176,32,0.15)",
    price: 75, type: "consumable", qty: 10
  },
  {
    id: "unlimited",  name: "Безліміт",
    desc: "Необмежені лайки на місяць",
    icon: "♾", bg: "rgba(0,210,106,0.15)",
    price: 150, type: "subscription", period: "month"
  },
  {
    id: "invisible",  name: "Невидимка",
    desc: "Анонімний перегляд профілів",
    icon: "👻", bg: "rgba(191,90,242,0.15)",
    price: 200, type: "subscription", period: "month"
  },
  {
    id: "spotlight",  name: "Spotlight",
    desc: "Топ-1 у вашому місті на 24 год",
    icon: "💎", bg: "rgba(255,215,0,0.15)",
    price: 500, type: "consumable", duration: 86400000
  },
  {
    id: "pro",        name: "REDLINE PRO",
    desc: "Всі функції без обмежень",
    icon: "👑", bg: "rgba(255,45,85,0.15)",
    price: 300, type: "subscription", period: "month"
  }
];

const STARS_PACKS = [
  { stars: 50,  price: "₴29",  label: "50 ⭐" },
  { stars: 200, price: "₴99",  label: "200 ⭐", popular: true },
  { stars: 500, price: "₴199", label: "500 ⭐" },
  { stars: 1000,price: "₴349", label: "1000 ⭐" },
  { stars: 2500,price: "₴749", label: "2500 ⭐" },
  { stars: 5000,price: "₴1399",label: "5000 ⭐" }
];

/* ── Стан ────────────────────────────────────────────────── */
const DEFAULT_STATE = {
  screen: "onboarding",
  theme: "dark",
  profile: {
    name: "", age: "", city: "", goal: "Стосунки",
    bio: "", interests: [], music: [], character: [],
    photos: []
  },
  onboardStep: 0,
  decisions: [],
  matches: [],
  chats: {},
  unlocked: [],
  cardPhoto: {},
  stars: 0,
  owned: {},
  boostExpiry: null,
  spotlightExpiry: null,
  superlikesLeft: 3,
  likesLeft: 20,
  likesReset: null,
  undoCount: 0,
  undoReset: null,
  newLikes: [],
  seenLikesCount: 0,
  activityTimers: {},
  lastActive: {}
};

let S = DEFAULT_STATE;

function loadState() {
  try {
    const raw = localStorage.getItem("rl3_state");
    if (raw) S = deepMerge(DEFAULT_STATE, JSON.parse(raw));
  } catch {}
  resetDailyCounters();
}

function deepMerge(base, val) {
  if (!val || typeof val !== "object") return val ?? base;
  const out = { ...base };
  for (const k of Object.keys(val)) {
    out[k] = (base[k] && typeof base[k] === "object" && !Array.isArray(base[k]))
      ? deepMerge(base[k], val[k])
      : val[k];
  }
  return out;
}

function save() {
  try { localStorage.setItem("rl3_state", JSON.stringify(S)); } catch {}
}

function resetDailyCounters() {
  const now = Date.now();
  const day = 86400000;
  if (!S.likesReset || now - S.likesReset > day) {
    S.likesLeft = hasProduct("unlimited") ? Infinity : 20;
    S.likesReset = now;
  }
  if (!S.undoReset || now - S.undoReset > day) {
    S.undoCount = 0;
    S.undoReset = now;
  }
  if (!S.superlikesLeft) S.superlikesLeft = 3;
}

/* ── Telegram Stars API ──────────────────────────────────── */
function hasProduct(id) {
  const o = S.owned[id];
  if (!o) return false;
  if (o.type === "subscription") return Date.now() < o.expiry;
  if (o.type === "consumable")   return (o.qty || 0) > 0;
  return !!o;
}

function buyWithStars(productId, onSuccess) {
  const prod = STORE_PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  // Telegram Stars invoice
  if (TG?.openInvoice) {
    // В реальному боті тут буде посилання від сервера
    // TG.openInvoice(invoiceLink, (status) => { if (status === "paid") onSuccess(); });
    // Для демо — симулюємо покупку
    simulatePurchase(prod, onSuccess);
  } else {
    simulatePurchase(prod, onSuccess);
  }
}

function simulatePurchase(prod, onSuccess) {
  if (S.stars < prod.price) {
    showToast(`Недостатньо зірок ⭐ Потрібно ${prod.price}`);
    setTimeout(() => openStore(), 800);
    return;
  }
  S.stars -= prod.price;

  if (prod.type === "subscription") {
    S.owned[prod.id] = { type: "subscription", expiry: Date.now() + 30 * 86400000 };
  } else if (prod.type === "consumable") {
    if (prod.qty) {
      S.owned[prod.id] = { type: "consumable", qty: (S.owned[prod.id]?.qty || 0) + prod.qty };
    } else if (prod.duration) {
      S.owned[prod.id] = { type: "consumable", qty: 1 };
      if (prod.id === "boost")     S.boostExpiry     = Date.now() + prod.duration;
      if (prod.id === "spotlight") S.spotlightExpiry = Date.now() + prod.duration;
    }
  }

  save();
  updateStarsBadge();
  onSuccess?.();
}

function buyStarsPack(pack) {
  // В реальному боті — Telegram Stars invoice
  if (TG?.openInvoice) {
    showToast("Відкриваємо оплату через Telegram...");
    // TG.openInvoice(invoiceLink, status => { if (status === "paid") { S.stars += pack.stars; save(); updateStarsBadge(); showToast(`+${pack.stars} ⭐ зараховано!`); } });
  }
  // Демо
  S.stars += pack.stars;
  save();
  updateStarsBadge();
  showToast(`+${pack.stars} ⭐ зараховано!`);
  renderStoreCard();
}

function updateStarsBadge() {
  const el = document.getElementById("stars-count");
  if (el) el.textContent = S.stars;
}

/* ── Тема ────────────────────────────────────────────────── */
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  const meta = document.getElementById("theme-meta");
  if (meta) meta.content = t === "dark" ? "#0a0a0f" : "#f0f0f5";
  const icon = document.getElementById("theme-icon");
  if (icon) icon.innerHTML = t === "dark"
    ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    : '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
}

/* ── Haptic ──────────────────────────────────────────────── */
function haptic(t = "light") {
  TG?.HapticFeedback?.impactOccurred(t);
}

/* ── Toast ───────────────────────────────────────────────── */
let toastTimer = null;
function showToast(text) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = text;
  el.classList.remove("hidden");
  el.style.animation = "none";
  requestAnimationFrame(() => { el.style.animation = ""; });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 3000);
}

/* ── Ripple ──────────────────────────────────────────────── */
function addRipple(el, e) {
  const r = document.createElement("span");
  r.className = "ripple";
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  r.style.cssText = `width:${size}px;height:${size}px;left:${(e?.clientX ?? rect.left + rect.width/2) - rect.left - size/2}px;top:${(e?.clientY ?? rect.top + rect.height/2) - rect.top - size/2}px`;
  el.appendChild(r);
  r.addEventListener("animationend", () => r.remove(), { once: true });
}

/* ── Навігація ───────────────────────────────────────────── */
function go(screen) {
  if (S.screen === screen) return;
  S.screen = screen;
  save();
  render();
  updateChrome();
}

function render() {
  const app = document.getElementById("app");
  if (!app) return;
  app.innerHTML = "";
  app.style.animation = "none";
  requestAnimationFrame(() => { app.style.animation = ""; });

  switch (S.screen) {
    case "onboarding": renderOnboarding(); break;
    case "home":       renderHome();       break;
    case "search":     renderSearch();     break;
    case "matches":    renderMatches();    break;
    case "likes":      renderLikes();      break;
    case "profile":    renderProfile();    break;
    default:           renderHome();
  }
}

function updateChrome() {
  // Tabs
  document.querySelectorAll(".tab").forEach(t => {
    const sc = t.dataset.screen;
    t.classList.toggle("active", sc === S.screen);
  });
  // Match dot
  const md = document.getElementById("match-dot");
  if (md) md.classList.toggle("on", S.matches.some(id => !S.chats[id]?.length));
  // Likes dot
  const ld = document.getElementById("likes-dot");
  if (ld) ld.classList.toggle("on", S.newLikes.length > S.seenLikesCount);
  // Stars badge
  updateStarsBadge();
  // Top status
  const st = document.getElementById("top-status");
  if (st) {
    const q = filteredProfiles();
    st.textContent = q.length > 0 ? `${q.length} анкет поруч` : "Знайомства нового покоління";
  }
}

/* ════════════════════════════════════════════════════════════
   ONBOARDING
   ════════════════════════════════════════════════════════════ */
const OB_STEPS = [
  { icon: "👋", title: "Привіт!", sub: "Як тебе звати?" },
  { icon: "🎂", title: "Скільки тобі років?", sub: "Вкажи свій вік" },
  { icon: "📍", title: "Де ти живеш?", sub: "Місто для пошуку" },
  { icon: "🎯", title: "Що шукаєш?", sub: "Мета знайомства" },
  { icon: "✨", title: "Розкажи про себе", sub: "Коротке біо" },
  { icon: "🎵", title: "Твої інтереси", sub: "Вибери що подобається" },
  { icon: "🚀", title: "Все готово!", sub: "Починаємо знайомства" }
];

const GOALS    = ["Стосунки","Серйозні стосунки","Дружба","Спілкування","Флірт"];
const INTERESTS = ["Музика","Подорожі","Спорт","Кіно","Книги","Кулінарія","Фото","Ігри","Мистецтво","Природа","Кава","Танці","Йога","Технології","Мода"];
const MUSIC    = ["Pop","Rock","Indie","Jazz","Classical","Electronic","Hip-Hop","R&B","Lo-fi","Ambient"];
const CHARACTER = ["Романтичний","Веселий","Серйозний","Творчий","Активний","Спокійний","Інтелектуальний","Відкритий","Амбітний","Турботливий"];

function renderOnboarding() {
  const app = document.getElementById("app");
  const step = S.onboardStep;
  const total = OB_STEPS.length;
  const info = OB_STEPS[step];
  const p = S.profile;

  app.innerHTML = `
    <div class="onboarding">
      <div class="progress"><span style="width:${((step+1)/total)*100}%"></span></div>
      <div class="onboard-card card">
        <div class="step-top">
          <div class="step-icon">${info.icon}</div>
          <div>
            <strong style="font-size:18px;font-weight:800">${info.title}</strong>
            <div class="small mt-8">${info.sub}</div>
          </div>
        </div>
        ${renderOBControl(step)}
        <div class="footer-actions">
          ${step > 0 ? `<button class="btn-ghost ripple-host" data-action="ob-back">← Назад</button>` : ""}
          <button class="btn ripple-host" data-action="ob-next">
            ${step === total - 1 ? "🚀 Почати знайомства" : "Далі →"}
          </button>
        </div>
      </div>
    </div>`;
}

function renderOBControl(step) {
  const p = S.profile;
  switch (step) {
    case 0: return `<input class="input" id="ob-name" placeholder="Ваше ім'я" maxlength="30" value="${H(p.name)}" />`;
    case 1: return `<input class="input" id="ob-age"  placeholder="Вік (18–99)" type="number" min="18" max="99" value="${H(p.age)}" />`;
    case 2: return `<input class="input" id="ob-city" placeholder="Місто" maxlength="40" value="${H(p.city)}" />`;
    case 3: return `<div class="chips">${GOALS.map(g => `<button class="chip ripple-host${p.goal===g?" sel":""}" data-action="ob-goal" data-val="${A(g)}">${H(g)}</button>`).join("")}</div>`;
    case 4: return `<textarea class="textarea" id="ob-bio" placeholder="Розкажи про себе..." maxlength="300">${H(p.bio)}</textarea>`;
    case 5: return `
      <div>
        <div class="small" style="margin-bottom:8px">Інтереси</div>
        <div class="chips">${INTERESTS.map(i => `<button class="chip ripple-host${(p.interests||[]).includes(i)?" sel":""}" data-action="ob-interest" data-val="${A(i)}">${H(i)}</button>`).join("")}</div>
        <div class="small" style="margin:12px 0 8px">Музика</div>
        <div class="chips">${MUSIC.map(m => `<button class="chip ripple-host${(p.music||[]).includes(m)?" sel":""}" data-action="ob-music" data-val="${A(m)}">${H(m)}</button>`).join("")}</div>
        <div class="small" style="margin:12px 0 8px">Характер</div>
        <div class="chips">${CHARACTER.map(c => `<button class="chip ripple-host${(p.character||[]).includes(c)?" sel":""}" data-action="ob-char" data-val="${A(c)}">${H(c)}</button>`).join("")}</div>
      </div>`;
    case 6: return `
      <div class="info-card" style="text-align:center;padding:20px">
        <div style="font-size:52px;margin-bottom:12px">🎉</div>
        <strong style="font-size:20px;font-weight:900">Вітаємо, ${H(p.name || "друже")}!</strong>
        <p class="small" style="margin-top:8px">Ваш профіль готовий. Починаємо знайомства!</p>
        <div style="margin-top:14px;padding:12px;border-radius:16px;background:rgba(255,215,0,0.10);border:1px solid rgba(255,215,0,0.22)">
          <div style="color:var(--gold);font-weight:800;font-size:14px">🎁 Вітальний бонус</div>
          <div class="small" style="margin-top:4px">+100 ⭐ зірок на рахунок!</div>
        </div>
      </div>`;
    default: return "";
  }
}

function obNext() {
  const step = S.onboardStep;
  const p = S.profile;

  // Валідація
  if (step === 0) {
    const v = document.getElementById("ob-name")?.value.trim();
    if (!v) { showToast("Введіть ваше ім'я"); return; }
    p.name = v;
  } else if (step === 1) {
    const v = parseInt(document.getElementById("ob-age")?.value);
    if (!v || v < 18 || v > 99) { showToast("Вкажіть вік від 18 до 99"); return; }
    p.age = v;
  } else if (step === 2) {
    const v = document.getElementById("ob-city")?.value.trim();
    if (!v) { showToast("Введіть місто"); return; }
    p.city = v;
  } else if (step === 4) {
    const v = document.getElementById("ob-bio")?.value.trim();
    p.bio = v;
  }

  if (step === OB_STEPS.length - 1) {
    // Вітальний бонус
    S.stars = (S.stars || 0) + 100;
    S.screen = "home";
    save();
    render();
    updateChrome();
    showToast("🎉 +100 ⭐ вітальний бонус!");
    return;
  }

  S.onboardStep = step + 1;
  save();
  renderOnboarding();
}

function obBack() {
  if (S.onboardStep > 0) {
    S.onboardStep--;
    save();
    renderOnboarding();
  }
}

function obToggle(kind, val) {
  const p = S.profile;
  if (kind === "goal") { p.goal = val; }
  else {
    const arr = p[kind] || [];
    const idx = arr.indexOf(val);
    if (idx >= 0) arr.splice(idx, 1); else arr.push(val);
    p[kind] = arr;
  }
  save();
  renderOnboarding();
}

/* ════════════════════════════════════════════════════════════
   HOME — СТОПКА КАРТОК
   ════════════════════════════════════════════════════════════ */
function filteredProfiles() {
  const f = S.filter || {};
  const decided = new Set(S.decisions.map(d => d.id));
  return sortedQueue(PROFILES.filter(p => {
    if (decided.has(p.id)) return false;
    if (f.city && p.city.toLowerCase() !== f.city.toLowerCase()) return false;
    if (f.goal && p.goal !== f.goal) return false;
    if (f.maxDist && p.distance > f.maxDist) return false;
    if (f.minAge && p.age < f.minAge) return false;
    if (f.maxAge && p.age > f.maxAge) return false;
    return true;
  }));
}

function sortedQueue(arr) {
  return [...arr].sort((a, b) => {
    const sa = calcScore(a), sb = calcScore(b);
    if (b.boosted !== a.boosted) return b.boosted ? 1 : -1;
    return sb - sa;
  });
}

function calcScore(p) {
  const me = S.profile;
  let s = p.score || 50;
  const sharedInterests = inter(me.interests, p.interests).length;
  const sharedMusic     = inter(me.music, p.music).length;
  const sharedChar      = inter(me.character, p.character).length;
  s += sharedInterests * 5;
  s += sharedMusic * 3;
  s += sharedChar * 4;
  if (me.goal && p.goal === me.goal) s += 10;
  if (me.city && p.city === me.city) s += 8;
  if (p.online) s += 5;
  return Math.min(99, s);
}

function inter(a, b) { return (a||[]).filter(x => (b||[]).includes(x)); }

function renderHome() {
  const app = document.getElementById("app");
  const queue = filteredProfiles();

  if (queue.length === 0) {
    app.innerHTML = `
      <div class="sec-head"><div><h1>Знайомства</h1><p>Нові люди поруч</p></div></div>
      <div class="empty" style="min-height:300px">
        <div>
          <div style="font-size:52px;margin-bottom:12px">🔍</div>
          <strong>Анкети закінчились</strong>
          <p class="small" style="margin-top:8px">Спробуйте розширити фільтри або поверніться пізніше</p>
          <button class="btn ripple-host" style="margin-top:16px" data-action="go" data-screen="search">Змінити фільтри</button>
        </div>
      </div>`;
    return;
  }

  const p = queue[0];
  const p1 = queue[1];
  const p2 = queue[2];
  const photoIdx = S.cardPhoto[p.id] || 0;
  const isUnlocked = S.unlocked.includes(p.id);
  const score = calcScore(p);
  const sharedList = [
    ...inter(S.profile.interests, p.interests),
    ...inter(S.profile.music, p.music)
  ].slice(0, 3);

  app.innerHTML = `
    <div class="sec-head">
      <div><h1>Знайомства</h1><p>${filteredProfiles().length} анкет поруч</p></div>
      <button class="pill ripple-host" data-action="go" data-screen="search">Фільтри ⚙</button>
    </div>

    <div class="discover-stack" id="discover-stack">
      ${p2 ? `<div class="stack-ghost stack-ghost-2"></div>` : ""}
      ${p1 ? `<div class="stack-ghost stack-ghost-1"></div>` : ""}

      <div class="discover-card${isUnlocked?" unlocked":""}" id="discover-card" data-id="${A(p.id)}">
        <!-- Галерея -->
        <div class="dc-gallery" id="dc-gallery">
          ${p.photos.map((ph, i) => `<div class="dc-slide${i===photoIdx?" active":""}" style="background-image:url('${ph}')"></div>`).join("")}
        </div>
        <!-- Dots -->
        ${p.photos.length > 1 ? `<div class="gallery-dots">${p.photos.map((_,i) => `<div class="gdot${i===photoIdx?" active":""}"></div>`).join("")}</div>` : ""}
        <!-- Prev/Next photo zones -->
        <div class="gallery-prev" data-action="card-photo-prev" data-id="${A(p.id)}"></div>
        <div class="gallery-next" data-action="card-photo-next" data-id="${A(p.id)}"></div>
        <!-- Lock overlay -->
        <div class="dc-lock">
          <div class="lock-icon">🔒</div>
          <div class="lock-label">Натисни щоб відкрити</div>
        </div>
        <!-- Badges -->
        <div class="badge-row">
          ${p.online ? `<div class="badge online"><strong>● Онлайн</strong></div>` : `<div class="badge"><strong>${p.lastSeen || "Нещодавно"}</strong></div>`}
          ${p.boosted ? `<div class="badge boosted"><strong>🚀 Буст</strong></div>` : ""}
          ${sharedList.length > 0 ? `<div class="badge"><strong>❤ ${sharedList[0]}</strong></div>` : ""}
        </div>
        <!-- Content -->
        <div class="dc-content">
          <div class="name-row">
            <h2>${H(p.name)}, ${p.age}</h2>
            <div class="score-ring" style="--score:${score}"><span>${score}%</span></div>
          </div>
          <div class="dc-bio">${H(p.bio)}</div>
          <!-- Action grid -->
          <div class="action-grid" style="margin-top:12px">
            <button class="act-btn skip ripple-host" data-action="swipe" data-type="skip" data-id="${A(p.id)}" aria-label="Пропустити">✕</button>
            <button class="media-btn ripple-host" data-action="open-media" data-kind="voice" data-id="${A(p.id)}"${p.voice?"":" disabled"}>
              🎙 Голос
            </button>
            <button class="media-btn ripple-host" data-action="open-media" data-kind="video" data-id="${A(p.id)}"${p.video?"":" disabled"}>
              📹 Відео
            </button>
            <button class="act-btn super ripple-host" data-action="swipe" data-type="superlike" data-id="${A(p.id)}" aria-label="Суперлайк">★</button>
          </div>
          <button class="act-btn like ripple-host" style="width:100%;min-height:52px;border-radius:20px;margin-top:8px;font-size:16px" data-action="swipe" data-type="like" data-id="${A(p.id)}" aria-label="Лайкнути">
            ♥ Лайкнути
          </button>
          ${!isUnlocked ? `<button class="unlock-btn ripple-host" data-action="unlock-card" data-id="${A(p.id)}">🔓 Відкрити профіль</button>` : ""}
        </div>
      </div>
    </div>`;

  attachSwipe(p.id);
}

/* ── Unlock card ─────────────────────────────────────────── */
function unlockCard(id) {
  if (!S.unlocked.includes(id)) S.unlocked.push(id);
  save();
  const card = document.getElementById("discover-card");
  if (card) card.classList.add("unlocked");
  haptic("medium");
}

/* ── Gallery navigation ──────────────────────────────────── */
function changeCardPhoto(id, dir) {
  const p = PROFILES.find(x => x.id === id);
  if (!p) return;
  const cur = S.cardPhoto[id] || 0;
  const next = (cur + dir + p.photos.length) % p.photos.length;
  S.cardPhoto[id] = next;
  save();
  const gallery = document.getElementById("dc-gallery");
  if (!gallery) return;
  gallery.querySelectorAll(".dc-slide").forEach((s, i) => s.classList.toggle("active", i === next));
  document.querySelectorAll(".gdot").forEach((d, i) => d.classList.toggle("active", i === next));
}

/* ── Swipe ───────────────────────────────────────────────── */
function doSwipe(type, profileId) {
  const p = PROFILES.find(x => x.id === profileId);
  if (!p) return;

  // Ліміти
  if (type === "like" || type === "superlike") {
    if (!hasProduct("unlimited") && S.likesLeft <= 0) {
      showToast("Ліміт лайків вичерпано. Купіть Безліміт ♾");
      setTimeout(() => openStore(), 800);
      return;
    }
    if (type === "superlike") {
      if (S.superlikesLeft <= 0 && !hasProduct("superlikes")) {
        showToast("Суперлайки закінчились. Купіть пакет ★");
        setTimeout(() => openStore(), 800);
        return;
      }
      if (hasProduct("superlikes")) {
        S.owned.superlikes.qty--;
        if (S.owned.superlikes.qty <= 0) delete S.owned.superlikes;
      } else {
        S.superlikesLeft = Math.max(0, (S.superlikesLeft || 0) - 1);
      }
    }
    if (!hasProduct("unlimited")) S.likesLeft = Math.max(0, (S.likesLeft || 0) - 1);
  }

  S.decisions.push({ id: profileId, type, ts: Date.now() });
  save();

  // Анімація
  const card = document.getElementById("discover-card");
  if (card) {
    card.classList.add(type === "skip" ? "fly-l" : type === "superlike" ? "fly-u" : "fly-r");
    card.addEventListener("animationend", () => {
      if (type === "like" || type === "superlike") confirmMatch(profileId, type);
      renderHome();
    }, { once: true });
  } else {
    if (type === "like" || type === "superlike") confirmMatch(profileId, type);
    renderHome();
  }

  haptic(type === "superlike" ? "heavy" : "medium");
  updateChrome();
}

function confirmMatch(profileId, type) {
  const p = PROFILES.find(x => x.id === profileId);
  if (!p || S.matches.includes(profileId)) return;

  // Взаємний матч з затримкою (симуляція)
  const delay = type === "superlike" ? 1200 : 1500 + Math.random() * 2000;
  const isMutual = type === "superlike" ? Math.random() < 0.65 : Math.random() < 0.40;

  setTimeout(() => {
    S.matches.push(profileId);
    S.chats[profileId] = S.chats[profileId] || [];
    S.activityTimers[profileId] = Date.now();
    S.newLikes = S.newLikes.filter(id => id !== profileId);
    save();
    updateChrome();
    showMatchSplash(p, isMutual);
    launchConfetti();
    haptic("heavy");
  }, delay);
}

/* ── Undo ────────────────────────────────────────────────── */
function doUndo() {
  const maxUndo = hasProduct("pro") ? 10 : 3;
  if (S.undoCount >= maxUndo) {
    showToast(`Ліміт скасувань: ${maxUndo}/день. Купіть PRO 👑`);
    setTimeout(() => openStore(), 800);
    return;
  }
  const last = S.decisions.pop();
  if (!last) { showToast("Нічого скасовувати"); return; }
  S.undoCount++;
  save();
  renderHome();
  showToast("↩ Скасовано");
  haptic("light");
}

/* ── Swipe gesture ───────────────────────────────────────── */
function attachSwipe(profileId) {
  const card = document.getElementById("discover-card");
  if (!card) return;

  let startX = 0, startY = 0, curX = 0, curY = 0, dragging = false;
  const THRESHOLD = 90;

  const indLike  = document.getElementById("ind-like");
  const indSkip  = document.getElementById("ind-skip");
  const indSuper = document.getElementById("ind-super");

  function showInd(type, opacity) {
    if (indLike)  indLike.style.opacity  = type === "like"  ? opacity : 0;
    if (indSkip)  indSkip.style.opacity  = type === "skip"  ? opacity : 0;
    if (indSuper) indSuper.style.opacity = type === "super" ? opacity : 0;
  }

  function resetCard() {
    card.style.transform = "";
    card.style.transition = "transform .3s var(--spring)";
    card.classList.remove("dragging");
    showInd(null, 0);
    dragging = false;
  }

  card.addEventListener("pointerdown", e => {
    if (e.target.closest("button")) return;
    startX = e.clientX; startY = e.clientY; curX = 0; curY = 0;
    dragging = true;
    card.classList.add("dragging");
    card.style.transition = "none";
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener("pointermove", e => {
    if (!dragging) return;
    curX = e.clientX - startX;
    curY = e.clientY - startY;
    const rot = curX * 0.08;
    card.style.transform = `translate(${curX}px,${curY}px) rotate(${rot}deg)`;
    const prog = Math.abs(curX) / THRESHOLD;
    if (curY < -50 && Math.abs(curX) < 40) {
      showInd("super", Math.min(1, Math.abs(curY) / THRESHOLD));
    } else if (curX > 0) {
      showInd("like", Math.min(1, prog));
    } else {
      showInd("skip", Math.min(1, prog));
    }
  });

  card.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove("dragging");
    showInd(null, 0);
    if (curY < -80 && Math.abs(curX) < 60) {
      card.style.transition = "";
      doSwipe("superlike", profileId);
    } else if (curX > THRESHOLD) {
      card.style.transition = "";
      doSwipe("like", profileId);
    } else if (curX < -THRESHOLD) {
      card.style.transition = "";
      doSwipe("skip", profileId);
    } else {
      resetCard();
    }
  });

  card.addEventListener("pointercancel", resetCard);

  // Клік для відкриття деталей (якщо не свайп)
  card.addEventListener("click", e => {
    if (Math.abs(curX) > 10 || Math.abs(curY) > 10) return;
    if (e.target.closest("button")) return;
    if (S.unlocked.includes(profileId)) openCardDetail(profileId);
  });
}

/* ════════════════════════════════════════════════════════════
   SEARCH — ФІЛЬТРИ
   ════════════════════════════════════════════════════════════ */
function renderSearch() {
  const app = document.getElementById("app");
  const f = S.filter || {};

  app.innerHTML = `
    <div class="sec-head"><div><h1>Пошук</h1><p>Налаштуйте фільтри</p></div></div>
    <div class="filters">
      <div class="filter-card card">
        <label>Місто</label>
        <input class="input" id="f-city" placeholder="Будь-яке" value="${H(f.city||"")}" />
      </div>
      <div class="filter-card card">
        <label>Вік: <strong id="age-val">${f.minAge||18}–${f.maxAge||50}</strong></label>
        <div class="range-row">
          <input type="range" id="f-min-age" min="18" max="60" value="${f.minAge||18}" />
        </div>
        <div class="range-row" style="margin-top:8px">
          <input type="range" id="f-max-age" min="18" max="60" value="${f.maxAge||50}" />
        </div>
      </div>
      <div class="filter-card card">
        <label>Відстань: <strong id="dist-val">${f.maxDist||50} км</strong></label>
        <input type="range" id="f-dist" min="1" max="100" value="${f.maxDist||50}" />
      </div>
      <div class="filter-card card">
        <label>Мета</label>
        <div class="chips">${GOALS.map(g => `<button class="chip ripple-host${(f.goal||"")==g?" sel":""}" data-action="f-goal" data-val="${A(g)}">${H(g)}</button>`).join("")}
        <button class="chip ripple-host${!f.goal?" sel":""}" data-action="f-goal" data-val="">Будь-яка</button></div>
      </div>
      <div class="filter-card card">
        <label>Тільки онлайн</label>
        <button class="chip ripple-host${f.onlineOnly?" sel":""}" data-action="f-online">
          ${f.onlineOnly ? "✓ Увімкнено" : "Вимкнено"}
        </button>
      </div>
      ${hasProduct("invisible") ? `
      <div class="filter-card card">
        <label>Режим невидимки 👻</label>
        <button class="chip ripple-host${f.invisible?" sel":""}" data-action="f-invisible">
          ${f.invisible ? "✓ Увімкнено" : "Вимкнено"}
        </button>
      </div>` : `
      <div class="filter-card card" style="border-color:rgba(255,215,0,0.22);background:rgba(255,215,0,0.06)">
        <label style="color:var(--gold)">Режим невидимки 👻 — Преміум</label>
        <button class="btn-gold ripple-host" data-action="buy-product" data-id="invisible">
          Купити за 200 ⭐
        </button>
      </div>`}
      <button class="btn ripple-host" data-action="apply-filters">Застосувати фільтри</button>
      <button class="btn-ghost ripple-host" data-action="reset-filters">Скинути</button>
    </div>`;

  // Live range labels
  document.getElementById("f-min-age")?.addEventListener("input", e => {
    document.getElementById("age-val").textContent = `${e.target.value}–${document.getElementById("f-max-age").value}`;
  });
  document.getElementById("f-max-age")?.addEventListener("input", e => {
    document.getElementById("age-val").textContent = `${document.getElementById("f-min-age").value}–${e.target.value}`;
  });
  document.getElementById("f-dist")?.addEventListener("input", e => {
    document.getElementById("dist-val").textContent = `${e.target.value} км`;
  });
}

function applyFilters() {
  S.filter = {
    city:      document.getElementById("f-city")?.value.trim() || "",
    minAge:    parseInt(document.getElementById("f-min-age")?.value) || 18,
    maxAge:    parseInt(document.getElementById("f-max-age")?.value) || 50,
    maxDist:   parseInt(document.getElementById("f-dist")?.value) || 50,
    goal:      S.filter?.goal || "",
    onlineOnly: S.filter?.onlineOnly || false,
    invisible: S.filter?.invisible || false
  };
  save();
  go("home");
  showToast("✓ Фільтри застосовано");
}

function resetFilters() {
  S.filter = {};
  save();
  go("home");
  showToast("Фільтри скинуто");
}

/* ════════════════════════════════════════════════════════════
   MATCHES — ЧАТИ
   ════════════════════════════════════════════════════════════ */
function renderMatches() {
  const app = document.getElementById("app");
  const newMatches = S.matches.filter(id => !(S.chats[id]?.length));
  const activeChats = S.matches.filter(id => S.chats[id]?.length);
  const now = Date.now();

  let html = `<div class="sec-head"><div><h1>Чати</h1><p>${S.matches.length} матчів</p></div></div>`;

  // Нові матчі — горизонтальна стрічка
  if (S.matches.length > 0) {
    html += `<div class="small" style="margin-bottom:8px">Нові матчі</div>
    <div class="new-matches-strip">`;
    S.matches.forEach(id => {
      const p = PROFILES.find(x => x.id === id);
      if (!p) return;
      const isMutual = S.decisions.find(d => d.id === id && d.type === "superlike");
      html += `
        <div class="new-match-item ripple-host" data-action="open-chat" data-id="${A(id)}">
          <div class="new-match-avatar${isMutual?" mutual":""}" style="background-image:url('${p.photos[0]}')"></div>
          <div class="new-match-name">${H(p.name)}</div>
        </div>`;
    });
    html += `</div>`;
  }

  // Активні чати
  if (activeChats.length > 0) {
    html += `<div class="small" style="margin:14px 0 8px">Повідомлення</div><div class="stack">`;
    activeChats.forEach(id => {
      const p = PROFILES.find(x => x.id === id);
      if (!p) return;
      const msgs = S.chats[id] || [];
      const last = msgs[msgs.length - 1];
      const isUrgent = S.activityTimers[id] && (now - S.activityTimers[id]) > 20 * 3600000;
      const unread = msgs.filter(m => m.from === "them" && !m.read).length;
      html += `
        <button class="match-item ripple-host${isUrgent?" urgent":""}" data-action="open-chat" data-id="${A(id)}">
          <div class="avatar${p.online?" online-dot":""}" style="background-image:url('${p.photos[0]}')"></div>
          <div style="min-width:0">
            <div style="display:flex;align-items:center;gap:6px">
              <strong class="truncate">${H(p.name)}, ${p.age}</strong>
              ${isUrgent ? `<span style="font-size:10px;color:var(--yellow)">⏰</span>` : ""}
            </div>
            <div class="small truncate">${last ? H(last.text.slice(0,50)) : "Напишіть першим!"}</div>
          </div>
          <div style="text-align:right;flex-shrink:0">
            ${unread > 0 ? `<div style="background:var(--red);color:#fff;border-radius:10px;padding:2px 7px;font-size:11px;font-weight:800">${unread}</div>` : ""}
            <div class="small" style="margin-top:4px">${last ? formatTime(last.ts) : ""}</div>
          </div>
        </button>`;
    });
    html += `</div>`;
  }

  if (S.matches.length === 0) {
    html += `<div class="empty">
      <div>
        <div style="font-size:52px;margin-bottom:12px">💬</div>
        <strong>Матчів поки немає</strong>
        <p class="small" style="margin-top:8px">Лайкайте анкети і чекайте взаємності</p>
        <button class="btn ripple-host" style="margin-top:16px" data-action="go" data-screen="home">Знайти людей</button>
      </div>
    </div>`;
  }

  app.innerHTML = html;
}

function formatTime(ts) {
  if (!ts) return "";
  const diff = Date.now() - ts;
  if (diff < 60000) return "щойно";
  if (diff < 3600000) return `${Math.floor(diff/60000)} хв`;
  if (diff < 86400000) return `${Math.floor(diff/3600000)} год`;
  return new Date(ts).toLocaleDateString("uk-UA", { day:"numeric", month:"short" });
}

/* ── Open chat ───────────────────────────────────────────── */
function openChat(profileId) {
  const p = PROFILES.find(x => x.id === profileId);
  if (!p) return;
  S.activityTimers[profileId] = Date.now();
  const msgs = S.chats[profileId] || [];
  msgs.forEach(m => { if (m.from === "them") m.read = true; });
  save();

  const ICEBREAKERS = [
    "Привіт! Що тебе привабило в моєму профілі? 😊",
    "Привіт! Яке місце в Україні ти хотів(ла) б відвідати?",
    "Привіт! Що для тебе ідеальне перше побачення?",
    "Привіт! Яка твоя улюблена пісня зараз? 🎵"
  ];

  const modal = document.getElementById("modal");
  modal.innerHTML = `
    <div class="modal-card">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
        <div class="avatar${p.online?" online-dot":""}" style="background-image:url('${p.photos[0]}');width:48px;height:48px;border-radius:16px"></div>
        <div style="min-width:0">
          <strong>${H(p.name)}, ${p.age}</strong>
          <div class="small">${p.online ? "● Онлайн" : p.lastSeen || "Нещодавно"}</div>
        </div>
        <button class="round-btn" style="margin-left:auto" data-action="close-modal" aria-label="Закрити">✕</button>
      </div>

      <div class="chat-log" id="chat-log">
        ${msgs.map(m => renderBubble(m)).join("")}
        ${msgs.length === 0 ? `<div class="small" style="text-align:center;padding:16px">Напишіть першим! 👋</div>` : ""}
      </div>

      <div class="small" style="margin:10px 0 8px">Криголами</div>
      <div style="display:grid;gap:6px;margin-bottom:10px">
        ${ICEBREAKERS.slice(0,2).map(ice => `<button class="icebreaker-btn ripple-host" data-action="send-ice" data-id="${A(profileId)}" data-text="${A(ice)}">${H(ice)}</button>`).join("")}
      </div>

      <div class="composer">
        <button class="voice-record-btn ripple-host" id="voice-btn" data-action="toggle-voice" data-id="${A(profileId)}" aria-label="Голосове повідомлення">🎙</button>
        <input class="input" id="chat-input" placeholder="Написати..." style="min-height:44px" />
        <button class="btn ripple-host" id="send-btn" data-action="send-msg" data-id="${A(profileId)}" aria-label="Надіслати">➤</button>
      </div>
    </div>`;

  modal.classList.remove("hidden");

  // Enter to send
  document.getElementById("chat-input")?.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMsg(profileId); }
  });

  // Scroll to bottom
  const log = document.getElementById("chat-log");
  if (log) log.scrollTop = log.scrollHeight;
}

function renderBubble(m) {
  if (m.type === "voice") {
    return `<div class="bubble${m.from==="me"?" me":""} voice-msg">
      🎙
      <div class="voice-wave">${Array(8).fill(0).map((_,i) => `<span style="height:${8+Math.random()*14}px;animation-delay:${i*0.07}s"></span>`).join("")}</div>
      <span style="font-size:11px;opacity:.7">${m.duration||"0:03"}</span>
    </div>`;
  }
  return `<div class="bubble${m.from==="me"?" me":""}">${H(m.text)}</div>`;
}

function sendMsg(profileId, text) {
  const input = document.getElementById("chat-input");
  const txt = text || input?.value.trim();
  if (!txt) return;
  if (input) input.value = "";

  const msg = { from: "me", text: txt, ts: Date.now(), read: true };
  if (!S.chats[profileId]) S.chats[profileId] = [];
  S.chats[profileId].push(msg);
  save();

  const log = document.getElementById("chat-log");
  if (log) {
    const el = document.createElement("div");
    el.innerHTML = renderBubble(msg);
    log.appendChild(el.firstElementChild);
    log.scrollTop = log.scrollHeight;
  }

  haptic("light");

  // Відповідь бота
  const p = PROFILES.find(x => x.id === profileId);
  const REPLIES = [
    `Привіт, ${S.profile.name || "друже"}! 😊 Дякую за повідомлення!`,
    "Цікаво! Розкажи більше про себе 🙂",
    "Ха, мені теж це подобається! ❤",
    "Може зустрінемось на каву? ☕",
    "Ти дуже цікавий(а) 😊",
    "Згодна! А ти звідки? 📍",
    "Обожнюю таких людей! ✨"
  ];
  setTimeout(() => {
    const reply = { from: "them", text: REPLIES[Math.floor(Math.random()*REPLIES.length)], ts: Date.now(), read: false };
    S.chats[profileId].push(reply);
    save();
    if (log) {
      const el = document.createElement("div");
      el.innerHTML = renderBubble(reply);
      log.appendChild(el.firstElementChild);
      log.scrollTop = log.scrollHeight;
    }
  }, 1200 + Math.random() * 1500);
}

/* ── Voice recording ─────────────────────────────────────── */
let mediaRecorder = null;
let isRecording = false;

function toggleVoice(profileId) {
  const btn = document.getElementById("voice-btn");
  if (isRecording) {
    mediaRecorder?.stop();
    isRecording = false;
    if (btn) btn.classList.remove("recording");
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    showToast("Мікрофон недоступний");
    return;
  }
  navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
    mediaRecorder = new MediaRecorder(stream);
    const chunks = [];
    mediaRecorder.ondataavailable = e => chunks.push(e.data);
    mediaRecorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const msg = { from: "me", type: "voice", duration: "0:03", ts: Date.now(), read: true };
      if (!S.chats[profileId]) S.chats[profileId] = [];
      S.chats[profileId].push(msg);
      save();
      const log = document.getElementById("chat-log");
      if (log) {
        const el = document.createElement("div");
        el.innerHTML = renderBubble(msg);
        log.appendChild(el.firstElementChild);
        log.scrollTop = log.scrollHeight;
      }
    };
    mediaRecorder.start();
    isRecording = true;
    if (btn) btn.classList.add("recording");
    haptic("medium");
    setTimeout(() => { if (isRecording) { mediaRecorder?.stop(); isRecording = false; if (btn) btn.classList.remove("recording"); } }, 30000);
  }).catch(() => showToast("Немає доступу до мікрофону"));
}

/* ════════════════════════════════════════════════════════════
   LIKES — ХТО ЛАЙКНУВ
   ════════════════════════════════════════════════════════════ */
function renderLikes() {
  const app = document.getElementById("app");
  S.seenLikesCount = S.newLikes.length;
  save();
  updateChrome();

  // Симулюємо лайки від профілів
  const likers = PROFILES.filter(p => !S.matches.includes(p.id)).slice(0, 6);
  const canSee = hasProduct("see_likes") || hasProduct("pro");

  let html = `<div class="sec-head"><div><h1>Лайки</h1><p>${likers.length} людей лайкнули тебе</p></div></div>`;

  if (!canSee) {
    html += `<div class="likes-paywall">
      <div style="font-size:40px;margin-bottom:10px">👁</div>
      <h3>Хочуть тебе</h3>
      <p>${likers.length} людей лайкнули ваш профіль. Відкрийте щоб побачити хто!</p>
      <button class="btn-gold ripple-host" data-action="buy-product" data-id="see_likes">
        ⭐ Відкрити за 100 зірок/міс
      </button>
    </div>`;
  }

  html += `<div class="likes-grid">`;
  likers.forEach((p, i) => {
    const isBlurred = !canSee;
    html += `
      <div class="like-card ripple-host" data-action="${canSee ? "open-detail" : "buy-product"}" data-id="${canSee ? A(p.id) : "see_likes"}">
        <div class="like-card-photo${isBlurred?" blurred":""}" style="background-image:url('${p.photos[0]}')"></div>
        <div class="like-card-overlay"></div>
        <div class="like-card-info">
          <strong>${isBlurred ? "???" : H(p.name)}</strong>
          <small>${isBlurred ? "?? років" : `${p.age} р, ${p.city}`}</small>
        </div>
        ${isBlurred ? `<div class="like-card-lock"><div class="like-card-lock-inner"><span class="lock-emoji">🔒</span><span>Відкрити</span></div></div>` : ""}
      </div>`;
  });
  html += `</div>`;

  app.innerHTML = html;
}

/* ════════════════════════════════════════════════════════════
   PROFILE
   ════════════════════════════════════════════════════════════ */
function renderProfile() {
  const app = document.getElementById("app");
  const p = S.profile;
  const totalDecisions = S.decisions.length;
  const likes = S.decisions.filter(d => d.type === "like" || d.type === "superlike").length;
  const completion = calcCompletion();
  const photo = p.photos?.[0] || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&q=80";

  app.innerHTML = `
    <div class="sec-head"><div><h1>Профіль</h1><p>Ваша анкета</p></div></div>

    <div class="profile-banner" style="background-image:url('${photo}')"></div>
    <div class="profile-avatar-wrap">
      <div class="profile-avatar" style="background-image:url('${photo}')"></div>
      <div style="min-width:0;padding-bottom:4px">
        <strong style="font-size:20px;font-weight:900">${H(p.name||"Ваше ім'я")}</strong>
        <div class="small">${p.age ? `${p.age} р` : ""}${p.city ? `, ${H(p.city)}` : ""}</div>
      </div>
    </div>

    <div class="stats mt-16">
      <div class="stat">
        <strong>${S.matches.length}</strong>
        <div class="small">Матчів</div>
      </div>
      <div class="stat">
        <strong>${likes}</strong>
        <div class="small">Лайків дано</div>
      </div>
      <div class="stat">
        <strong>${S.stars}</strong>
        <div class="small">⭐ Зірок</div>
      </div>
      <div class="stat">
        <strong>${completion}%</strong>
        <div class="small">Заповненість</div>
      </div>
    </div>

    ${completion < 100 ? `
    <div class="info-card mt-12" style="border-color:rgba(255,176,32,0.30);background:rgba(255,176,32,0.06)">
      <div class="info-card-title">⚠ Заповніть профіль</div>
      <div class="progress" style="margin-bottom:8px"><span style="width:${completion}%"></span></div>
      <div class="small">Повний профіль отримує в 3× більше матчів</div>
    </div>` : ""}

    ${S.boostExpiry && Date.now() < S.boostExpiry ? `
    <div class="info-card mt-12" style="border-color:rgba(255,45,85,0.30);background:rgba(255,45,85,0.06)">
      <div class="info-card-title">🚀 Буст активний</div>
      <div class="small">Ваш профіль у топі до ${new Date(S.boostExpiry).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"})}</div>
    </div>` : ""}

    <div class="stack mt-12">
      <button class="btn-ghost ripple-host" data-action="edit-profile">✏ Редагувати профіль</button>
      <button class="btn ripple-host" data-action="buy-product" data-id="boost">🚀 Буст профілю (50 ⭐)</button>
      <button class="btn-gold ripple-host" data-action="open-store">⭐ Магазин зірок</button>
      <button class="btn-ghost ripple-host" data-action="open-admin">⚙ Адмін-панель</button>
      <button class="btn-danger ripple-host" data-action="reset-app">🗑 Скинути дані</button>
    </div>`;
}

function calcCompletion() {
  const p = S.profile;
  let score = 0;
  if (p.name)                     score += 20;
  if (p.age)                      score += 15;
  if (p.city)                     score += 15;
  if (p.bio && p.bio.length > 20) score += 20;
  if ((p.interests||[]).length>2) score += 15;
  if ((p.music||[]).length>1)     score += 10;
  if ((p.character||[]).length>1) score += 5;
  return score;
}

/* ── Edit profile ────────────────────────────────────────── */
function editProfile() {
  const p = S.profile;
  const modal = document.getElementById("modal");
  modal.innerHTML = `
    <div class="modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        <strong style="font-size:18px;font-weight:800">Редагувати профіль</strong>
        <button class="round-btn" data-action="close-modal">✕</button>
      </div>
      <div class="stack">
        <input class="input" id="ep-name" placeholder="Ім'я" value="${H(p.name)}" maxlength="30" />
        <input class="input" id="ep-age"  placeholder="Вік" type="number" min="18" max="99" value="${H(p.age)}" />
        <input class="input" id="ep-city" placeholder="Місто" value="${H(p.city)}" maxlength="40" />
        <textarea class="textarea" id="ep-bio" placeholder="Біо...">${H(p.bio)}</textarea>
        <div class="small">Мета</div>
        <div class="chips">${GOALS.map(g => `<button class="chip ripple-host${p.goal===g?" sel":""}" data-action="ep-goal" data-val="${A(g)}">${H(g)}</button>`).join("")}</div>
        <div class="small">Інтереси</div>
        <div class="chips">${INTERESTS.map(i => `<button class="chip ripple-host${(p.interests||[]).includes(i)?" sel":""}" data-action="ep-interest" data-val="${A(i)}">${H(i)}</button>`).join("")}</div>
        <button class="btn ripple-host" data-action="save-profile">💾 Зберегти</button>
      </div>
    </div>`;
  modal.classList.remove("hidden");
}

function saveProfile() {
  S.profile.name    = document.getElementById("ep-name")?.value.trim() || S.profile.name;
  S.profile.age     = parseInt(document.getElementById("ep-age")?.value) || S.profile.age;
  S.profile.city    = document.getElementById("ep-city")?.value.trim() || S.profile.city;
  S.profile.bio     = document.getElementById("ep-bio")?.value.trim() || S.profile.bio;
  save();
  closeModal();
  renderProfile();
  showToast("✓ Профіль збережено");
}

/* ════════════════════════════════════════════════════════════
   CARD DETAIL MODAL
   ════════════════════════════════════════════════════════════ */
function openCardDetail(profileId) {
  const p = PROFILES.find(x => x.id === profileId);
  if (!p) return;
  const score = calcScore(p);
  const sharedInterests = inter(S.profile.interests, p.interests);
  const sharedMusic     = inter(S.profile.music, p.music);
  const photoIdx = S.cardPhoto[profileId] || 0;

  const modal = document.getElementById("modal");
  modal.innerHTML = `
    <div class="modal-card">
      <div class="detail-photo" id="detail-photo" style="background-image:url('${p.photos[photoIdx]}')">
        <div class="detail-photo-nav">
          <button data-action="detail-photo-prev" data-id="${A(profileId)}" aria-label="Попереднє фото"></button>
          <button data-action="detail-photo-next" data-id="${A(profileId)}" aria-label="Наступне фото"></button>
        </div>
        ${p.photos.length > 1 ? `<div class="detail-dots">${p.photos.map((_,i) => `<div class="detail-dot${i===photoIdx?" active":""}"></div>`).join("")}</div>` : ""}
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
        <div>
          <h2 style="margin:0;font-size:26px;font-weight:900;letter-spacing:-.04em">${H(p.name)}, ${p.age}</h2>
          <div class="small">📍 ${H(p.city)} · ${p.distance} км · ${p.online ? "● Онлайн" : p.lastSeen}</div>
        </div>
        <div class="detail-score">❤ ${score}%</div>
      </div>

      <div class="detail-bio">${H(p.bio)}</div>

      ${sharedInterests.length > 0 ? `
      <div class="detail-section">
        <div class="detail-section-title">Спільні інтереси</div>
        <div class="chips">${sharedInterests.map(i => `<span class="chip sel">${H(i)}</span>`).join("")}</div>
      </div>` : ""}

      ${sharedMusic.length > 0 ? `
      <div class="detail-section">
        <div class="detail-section-title">Спільна музика</div>
        <div class="chips">${sharedMusic.map(m => `<span class="chip sel">🎵 ${H(m)}</span>`).join("")}</div>
      </div>` : ""}

      <div class="detail-section">
        <div class="detail-section-title">Чому ви підходите</div>
        <ul class="why-list">
          ${p.goal === S.profile.goal ? `<li>Однакова мета: ${H(p.goal)}</li>` : ""}
          ${p.city === S.profile.city ? `<li>Одне місто: ${H(p.city)}</li>` : ""}
          ${sharedInterests.length > 0 ? `<li>${sharedInterests.length} спільних інтересів</li>` : ""}
          ${sharedMusic.length > 0 ? `<li>${sharedMusic.length} спільних музичних смаків</li>` : ""}
          ${p.online ? "<li>Зараз онлайн</li>" : ""}
          <li>Сумісність: ${score}%</li>
        </ul>
      </div>

      ${p.interests.length > 0 ? `
      <div class="detail-section">
        <div class="detail-section-title">Всі інтереси</div>
        <div class="chips">${p.interests.map(i => `<span class="chip">${H(i)}</span>`).join("")}</div>
      </div>` : ""}

      <div class="detail-actions">
        <button class="act-btn skip ripple-host" data-action="swipe" data-type="skip" data-id="${A(profileId)}" aria-label="Пропустити">✕</button>
        <button class="media-btn ripple-host" data-action="open-media" data-kind="voice" data-id="${A(profileId)}"${p.voice?"":" disabled"}>🎙 Голос</button>
        <button class="media-btn ripple-host" data-action="open-media" data-kind="video" data-id="${A(profileId)}"${p.video?"":" disabled"}>📹 Відео</button>
        <button class="act-btn super ripple-host" data-action="swipe" data-type="superlike" data-id="${A(profileId)}" aria-label="Суперлайк">★</button>
      </div>
      <button class="btn ripple-host" style="margin-top:8px" data-action="swipe" data-type="like" data-id="${A(profileId)}">♥ Лайкнути</button>
      <button class="btn-ghost ripple-host" style="margin-top:8px" data-action="close-modal">Закрити</button>
    </div>`;

  modal.classList.remove("hidden");
}

function changeDetailPhoto(profileId, dir) {
  const p = PROFILES.find(x => x.id === profileId);
  if (!p) return;
  const cur = S.cardPhoto[profileId] || 0;
  const next = (cur + dir + p.photos.length) % p.photos.length;
  S.cardPhoto[profileId] = next;
  save();
  const dp = document.getElementById("detail-photo");
  if (dp) {
    dp.style.backgroundImage = `url('${p.photos[next]}')`;
    dp.querySelectorAll(".detail-dot").forEach((d, i) => d.classList.toggle("active", i === next));
  }
}

/* ── Open media ──────────────────────────────────────────── */
function openMedia(profileId, kind) {
  const p = PROFILES.find(x => x.id === profileId);
  if (!p) return;
  if (kind === "voice" && !p.voice) { showToast("Голосове недоступне"); return; }
  if (kind === "video" && !p.video) { showToast("Відео недоступне"); return; }

  const modal = document.getElementById("modal");
  modal.innerHTML = `
    <div class="modal-card" style="text-align:center">
      <div style="font-size:52px;margin-bottom:12px">${kind === "voice" ? "🎙" : "📹"}</div>
      <strong style="font-size:18px;font-weight:800">${kind === "voice" ? "Голосове знайомство" : "Відео знайомство"}</strong>
      <p class="small" style="margin-top:8px">${H(p.name)} доступна для ${kind === "voice" ? "голосового" : "відео"} знайомства</p>
      <div style="margin:16px 0;padding:16px;border-radius:18px;background:rgba(255,45,85,0.08);border:1px solid rgba(255,45,85,0.20)">
        <div style="font-size:32px;margin-bottom:8px">${kind === "voice" ? "📞" : "🎥"}</div>
        <div class="small">Функція буде доступна після матчу</div>
      </div>
      <button class="btn ripple-host" data-action="swipe" data-type="like" data-id="${A(profileId)}">♥ Лайкнути ${H(p.name)}</button>
      <button class="btn-ghost ripple-host" style="margin-top:8px" data-action="close-modal">Закрити</button>
    </div>`;
  modal.classList.remove("hidden");
}

/* ════════════════════════════════════════════════════════════
   STARS STORE
   ════════════════════════════════════════════════════════════ */
function openStore() {
  const overlay = document.getElementById("stars-overlay");
  overlay.classList.remove("hidden");
  renderStoreCard();
}

function renderStoreCard() {
  const overlay = document.getElementById("stars-overlay");
  overlay.innerHTML = `
    <div class="store-card">
      <button style="position:absolute;top:16px;right:16px" class="round-btn" data-action="close-store" aria-label="Закрити">✕</button>
      <div class="store-header">
        <div class="store-star-icon">⭐</div>
        <div class="store-title">Магазин REDLINE</div>
        <div class="store-sub">Telegram Stars — офіційна валюта Telegram</div>
      </div>

      <div class="stars-balance-card">
        <div>
          <div class="balance-val">⭐ ${S.stars}</div>
          <div class="balance-label">Ваш баланс зірок</div>
        </div>
        <div class="small" style="text-align:right;max-width:120px">Зірки можна купити в Telegram</div>
      </div>

      <div class="store-section-title">Поповнити баланс</div>
      <div class="stars-packs">
        ${STARS_PACKS.map(pk => `
          <button class="pack-btn ripple-host${pk.popular?" popular":""}" data-action="buy-stars" data-stars="${pk.stars}" data-price="${A(pk.price)}">
            ${pk.popular ? `<div class="pack-popular-badge">ХІТ</div>` : ""}
            <div class="pack-stars">${pk.stars}</div>
            <div style="font-size:9px;color:var(--gold);margin:2px 0">⭐ зірок</div>
            <div class="pack-price">${pk.price}</div>
          </button>`).join("")}
      </div>

      <div class="store-section-title">Функції та підписки</div>
      <div class="product-list">
        ${STORE_PRODUCTS.map(prod => {
          const owned = hasProduct(prod.id);
          return `
          <button class="product-item ripple-host${owned?" owned":""}" data-action="buy-product" data-id="${A(prod.id)}">
            <div class="product-icon" style="background:${prod.bg}">${prod.icon}</div>
            <div>
              <div class="product-name">${H(prod.name)}</div>
              <div class="product-desc">${H(prod.desc)}</div>
            </div>
            <div class="product-price${owned?" owned-label":""}">
              ${owned ? "✓ Активно" : `${prod.price} ⭐`}
            </div>
          </button>`;
        }).join("")}
      </div>

      <div style="margin-top:16px;padding:12px;border-radius:16px;background:rgba(255,215,0,0.06);border:1px solid rgba(255,215,0,0.15);font-size:12px;color:var(--muted);text-align:center">
        Зірки — офіційна валюта Telegram. Купуються через Telegram і конвертуються в Toncoin.
      </div>
    </div>`;
}

function closeStore() {
  document.getElementById("stars-overlay")?.classList.add("hidden");
}

/* ── Admin panel ─────────────────────────────────────────── */
function openAdmin() {
  const modal = document.getElementById("modal");
  modal.innerHTML = `
    <div class="modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        <strong style="font-size:18px;font-weight:800">⚙ Адмін-панель</strong>
        <button class="round-btn" data-action="close-modal">✕</button>
      </div>
      <div class="stack">
        <div class="info-card">
          <div class="info-card-title">📊 Статистика</div>
          <div class="small">Всього рішень: ${S.decisions.length}</div>
          <div class="small">Матчів: ${S.matches.length}</div>
          <div class="small">Зірок: ${S.stars}</div>
          <div class="small">Лайків залишилось: ${S.likesLeft === Infinity ? "∞" : S.likesLeft}</div>
          <div class="small">Суперлайків: ${S.superlikesLeft}</div>
        </div>
        <div class="info-card">
          <div class="info-card-title">🛍 Активні продукти</div>
          ${STORE_PRODUCTS.map(p => `<div class="small">${p.icon} ${p.name}: ${hasProduct(p.id) ? "✓ Активно" : "—"}</div>`).join("")}
        </div>
        <button class="btn ripple-host" data-action="admin-add-stars">+500 ⭐ (тест)</button>
        <button class="btn-ghost ripple-host" data-action="admin-unlock-all">Розблокувати всі картки</button>
        <button class="btn-ghost ripple-host" data-action="admin-add-match">Додати тестовий матч</button>
        <button class="btn-danger ripple-host" data-action="reset-app">🗑 Скинути всі дані</button>
      </div>
    </div>`;
  modal.classList.remove("hidden");
}

/* ── Match Splash ────────────────────────────────────────── */
function showMatchSplash(p, isMutual) {
  const splash = document.getElementById("match-splash");
  const myPhoto = S.profile.photos?.[0] || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80";
  const ICEBREAKERS = [
    `Привіт, ${H(p.name)}! Що тебе привабило в моєму профілі? 😊`,
    `Привіт! Яке місце в Україні ти хотів(ла) б відвідати?`,
    `Привіт! Що для тебе ідеальне перше побачення?`,
    `Привіт! Яка твоя улюблена пісня зараз? 🎵`
  ];

  splash.innerHTML = `
    <div class="match-splash-card">
      <div class="match-splash-avatars">
        <div class="avatar" style="background-image:url('${myPhoto}')"></div>
        <div class="avatar" style="background-image:url('${p.photos[0]}')"></div>
      </div>
      <h2>${isMutual ? "💥 Взаємний матч!" : "🎉 Матч!"}</h2>
      <p>Ви та ${H(p.name)} сподобались одне одному${isMutual ? " — і обидва поставили суперлайк!" : "!"}</p>
      <div class="icebreaker-list">
        ${ICEBREAKERS.slice(0,3).map(ice => `
          <button class="icebreaker-btn ripple-host" data-action="splash-ice" data-id="${A(p.id)}" data-text="${A(ice)}">${H(ice)}</button>
        `).join("")}
      </div>
      <button class="btn ripple-host" data-action="open-chat-from-splash" data-id="${A(p.id)}">💬 Написати ${H(p.name)}</button>
      <button class="btn-ghost ripple-host" style="margin-top:8px" data-action="close-splash">Продовжити знайомства</button>
    </div>`;
  splash.classList.remove("hidden");
}

function closeSplash() {
  document.getElementById("match-splash")?.classList.add("hidden");
}

/* ── Confetti ────────────────────────────────────────────── */
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const COLORS = ["#ff2d55","#ff8aa3","#ffd700","#5ac8fa","#bf5af2","#00d26a","#ff6a88"];
  const particles = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 80,
    vx: (Math.random() - 0.5) * 5,
    vy: 2 + Math.random() * 4,
    size: 6 + Math.random() * 8,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    rot: Math.random() * 360,
    rotV: (Math.random() - 0.5) * 8,
    shape: Math.random() < 0.5 ? "rect" : "circle"
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.rot += p.rotV;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, 1 - frame / 140);
      if (p.shape === "rect") ctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
      else { ctx.beginPath(); ctx.arc(0, 0, p.size/2, 0, Math.PI*2); ctx.fill(); }
      ctx.restore();
    });
    frame++;
    if (frame < 150) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

/* ── Modal ───────────────────────────────────────────────── */
function closeModal() {
  const modal = document.getElementById("modal");
  if (modal) modal.classList.add("hidden");
}

/* ════════════════════════════════════════════════════════════
   EVENT DELEGATION
   ════════════════════════════════════════════════════════════ */
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;

  // Ripple
  if (btn.classList.contains("ripple-host")) addRipple(btn, e);

  const action = btn.dataset.action;
  const id     = btn.dataset.id;
  const screen = btn.dataset.screen;

  switch (action) {
    // Navigation
    case "go":              go(screen); break;
    case "toggle-theme":    S.theme = S.theme === "dark" ? "light" : "dark"; save(); applyTheme(S.theme); break;
    case "undo":            doUndo(); break;

    // Onboarding
    case "ob-next":         obNext(); break;
    case "ob-back":         obBack(); break;
    case "ob-goal":         obToggle("goal", btn.dataset.val); break;
    case "ob-interest":     obToggle("interests", btn.dataset.val); break;
    case "ob-music":        obToggle("music", btn.dataset.val); break;
    case "ob-char":         obToggle("character", btn.dataset.val); break;

    // Home
    case "swipe":           closeModal(); doSwipe(btn.dataset.type, id); break;
    case "unlock-card":     unlockCard(id); break;
    case "card-photo-prev": changeCardPhoto(id, -1); break;
    case "card-photo-next": changeCardPhoto(id, +1); break;
    case "open-media":      openMedia(id, btn.dataset.kind); break;

    // Detail
    case "open-detail":     openCardDetail(id); break;
    case "detail-photo-prev": changeDetailPhoto(id, -1); break;
    case "detail-photo-next": changeDetailPhoto(id, +1); break;

    // Search
    case "f-goal":          S.filter = { ...(S.filter||{}), goal: btn.dataset.val }; save(); renderSearch(); break;
    case "f-online":        S.filter = { ...(S.filter||{}), onlineOnly: !S.filter?.onlineOnly }; save(); renderSearch(); break;
    case "f-invisible":     S.filter = { ...(S.filter||{}), invisible: !S.filter?.invisible }; save(); renderSearch(); break;
    case "apply-filters":   applyFilters(); break;
    case "reset-filters":   resetFilters(); break;

    // Matches / Chat
    case "open-chat":       openChat(id); break;
    case "send-msg":        sendMsg(id); break;
    case "send-ice":        sendMsg(id, btn.dataset.text); break;
    case "toggle-voice":    toggleVoice(id); break;

    // Splash
    case "splash-ice":
      closeSplash();
      openChat(id);
      setTimeout(() => sendMsg(id, btn.dataset.text), 300);
      break;
    case "open-chat-from-splash":
      closeSplash();
      openChat(id);
      break;
    case "close-splash":    closeSplash(); break;

    // Profile
    case "edit-profile":    editProfile(); break;
    case "save-profile":    saveProfile(); break;
    case "ep-goal":         S.profile.goal = btn.dataset.val; save(); editProfile(); break;
    case "ep-interest": {
      const arr = S.profile.interests || [];
      const idx = arr.indexOf(btn.dataset.val);
      if (idx >= 0) arr.splice(idx, 1); else arr.push(btn.dataset.val);
      S.profile.interests = arr; save(); editProfile(); break;
    }

    // Store
    case "open-store":      openStore(); break;
    case "close-store":     closeStore(); break;
    case "buy-stars":       buyStarsPack({ stars: parseInt(btn.dataset.stars), price: btn.dataset.price }); break;
    case "buy-product":
      buyWithStars(id, () => {
        showToast(`✓ ${STORE_PRODUCTS.find(p=>p.id===id)?.name} активовано!`);
        closeStore();
        render();
      });
      break;

    // Admin
    case "open-admin":      openAdmin(); break;
    case "admin-add-stars":
      S.stars += 500; save(); updateStarsBadge();
      showToast("+500 ⭐ додано (тест)");
      openAdmin();
      break;
    case "admin-unlock-all":
      PROFILES.forEach(p => { if (!S.unlocked.includes(p.id)) S.unlocked.push(p.id); });
      save(); closeModal(); renderHome();
      showToast("Всі картки розблоковано");
      break;
    case "admin-add-match": {
      const notMatched = PROFILES.filter(p => !S.matches.includes(p.id));
      if (notMatched.length > 0) {
        const p = notMatched[0];
        S.matches.push(p.id);
        S.chats[p.id] = S.chats[p.id] || [];
        save(); updateChrome();
        showToast(`Матч з ${p.name} додано`);
        openAdmin();
      } else showToast("Всі вже в матчах");
      break;
    }

    // Modal
    case "close-modal":     closeModal(); break;

    // Reset
    case "reset-app":
      if (confirm("Скинути всі дані? Це незворотньо.")) {
        localStorage.removeItem("rl3_state");
        S = { ...DEFAULT_STATE };
        save();
        location.reload();
      }
      break;
  }
});

// Backdrop click closes modal
document.getElementById("modal")?.addEventListener("click", e => {
  if (e.target === document.getElementById("modal")) closeModal();
});

// Backdrop click closes store
document.getElementById("stars-overlay")?.addEventListener("click", e => {
  if (e.target === document.getElementById("stars-overlay")) closeStore();
});

/* ── Escape key ──────────────────────────────────────────── */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeModal(); closeStore(); closeSplash(); }
});

/* ── Helpers ─────────────────────────────────────────────── */
function H(v) {
  return String(v ?? "")
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}
function A(v) { return H(v); }

/* ════════════════════════════════════════════════════════════
   INIT
   ════════════════════════════════════════════════════════════ */
loadState();
applyTheme(S.theme);
render();
updateChrome();

// Telegram WebApp theme sync
if (TG) {
  TG.onEvent("themeChanged", () => {
    if (TG.colorScheme === "dark" && S.theme !== "dark") {
      S.theme = "dark"; save(); applyTheme("dark");
    } else if (TG.colorScheme === "light" && S.theme !== "light") {
      S.theme = "light"; save(); applyTheme("light");
    }
  });
}

// Activity timer check
setInterval(() => {
  S.matches.forEach(id => {
    const timer = S.activityTimers[id];
    if (timer && (Date.now() - timer) > 23 * 3600000 && !S.chats[id]?.length) {
      showToast(`⏰ Напишіть ${PROFILES.find(p=>p.id===id)?.name || ""}!`);
    }
  });
}, 60 * 60 * 1000);
