/**
 * ПСК Челик Смедерево – Vanilla JavaScript логика
 * Модуларна организација по функционалностима ради лакшег одржавања и будуће API интеграције.
 */

"use strict";

/* ==========================================================================
   1. ЛОКАЛНИ ПОДАЦИ (спремни за будућу замену backend API позивима)
   ========================================================================== */

const UPCOMING_ACTIONS = [
  {
    id: "tara-orijentiring",
    destination: "Тара",
    activity: "Оријентиринг",
    iconType: "compass",
    day: "18.",
    month: "ОКТ",
    shortDescription:
      "Оријентација у природи, проналажење контролних тачака и сналажење на планинском терену.",
    fullDescription:
      "Целодневна оријентиринг акција у Националном парку Тара. Учесници ће радити са топографском картом и компасом, савладавати технике оријентације на шумском и планинском терену и проналазити задате контролне тачке у тимовима или индивидуално.",
    location: "Национални парк Тара – Митровац и околина",
    difficulty: "Средње тешка (прилагођена и почетницима уз водиче)",
    duration: "1 дан (полазак у 06:00 из Смедерева, повратак око 21:00)",
    equipment:
      "Планинарске ципеле, компас, слојевита одећа, ранац 20–30L, минимум 1.5L воде",
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Национални парк Тара – густе шуме и планински пејзаж",
    fallbackKey: "tara",
  },
  {
    id: "kopaonik-planinarenje",
    destination: "Копаоник",
    activity: "Планинарење",
    iconType: "hiking",
    day: "25.",
    month: "ОКТ",
    shortDescription:
      "Планинарска тура кроз пределе Копаоника и уживање у планинским пејзажима.",
    fullDescription:
      "Класична јесења планинарска тура гребенима и четинарским шумама Копаоника. Стаза води кроз најлепше видиковце са погледом на околне планинске масиве, уз паузе за одмор, фотографисање и заједничко дружење чланова.",
    location: "Копаоник – Панчићев врх и околне стазе",
    difficulty: "Средње тешка стаза (око 15 км, висинска разлика 620 м)",
    duration: "1 дан (укупно трајање хода око 5–6 сати)",
    equipment:
      "Дубоке планинарске ципеле, штапови за ходање, ветровка, капа, вода и храна из ранца",
    image:
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Копаоник – планински врхови и четинарске шуме",
    fallbackKey: "kopaonik",
  },
  {
    id: "velebit-alpinizam",
    destination: "Велебит",
    activity: "Алпинизам",
    iconType: "alpinism",
    day: "01.",
    month: "НОВ",
    shortDescription:
      "Успон на захтевне планинске врхове и упознавање са алпинистичким изазовима.",
    fullDescription:
      "Викенд високогорска и алпинистичка акција на стрмим кречњачким стенама Велебита. Намењена је спремнијим планинарима и члановима жељним технички захтевнијих успона, кретања по стеновитом гребену и рада са основном алпинистичком опремом.",
    location: "Велебит – Пакленица и Јужни Велебит",
    difficulty: "Тешка / технички захтевна тура",
    duration: "2 дана (субота – недеља, ноћење у планинарском дому)",
    equipment:
      "Кацига, појас, сет за ферату/алпинизам, чврсте ципеле, топла гардероба, чеона лампа",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Велебит – стрме стене, кречњачки врхови и драматичан планински пејзаж",
    fallbackKey: "velebit",
  },
];

const ACTIVITY_DETAILS = {
  Оријентиринг: {
    title: "Оријентиринг – Сналажење у природи",
    description:
      "Наша оријентиринг секција бележи запажене резултате на домаћим и међународним такмичењима. Тренинзи обухватају читање специјализованих карти, рад са компасом и брзо доношење одлука на терену.",
    highlights: [
      "Редовни тренинзи за децу, омладину и сениоре",
      "Учешће у Оријентиринг лиги Србије и регионалним куповима",
      "Школа оријентације за нове чланове током пролећа и јесени",
    ],
  },
  Високогорство: {
    title: "Високогорство – Освајање великих врхова",
    description:
      "Високогорска секција организује успоне на врхове преко 2.000 метара надморске висине у земљи, региону и Европи, у летњим и зимским условима уз стручно вођство лиценцираних водича.",
    highlights: [
      "Успони на Рилу, Пирин, Олимп, Проклетије, Триглав и Алпе",
      "Обука за коришћење дереза, цепина и зимске опреме",
      "Припреме кондиције и безбедносне радионице",
    ],
  },
  Планинарење: {
    title: "Планинарење – За све љубитеље природе",
    description:
      "Викенд акције прилагођене различитим нивоима физичке спремности. Од лаганих шетњи Фрушком гором и Хомољем до целодневних успона широм Србије.",
    highlights: [
      "Акције сваког викенда са организованим превозом из Смедерева",
      "Дружење, фотографисање и упознавање природних лепота",
      "Отворено за рекреативце, породице и искусне планинаре",
    ],
  },
};

/* ==========================================================================
   2. ПОМОЋНЕ SVG ИКОНИЦЕ, ТРАНСЛИТЕРАЦИЈА ЗА ПРЕТРАГУ И FALLBACK ЗА СЛИКЕ
   ========================================================================== */

function getActivityBadgeSvg(iconType) {
  switch (iconType) {
    case "compass":
      return `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/>
          <polygon points="15.8,8.2 13.6,13.6 8.2,15.8 10.4,10.4" fill="currentColor" stroke="none"/>
        </svg>`;
    case "hiking":
      return `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="13" cy="5" r="2" fill="currentColor" stroke="none"/>
          <path d="M9 11l3-2 2 4-3 6"/>
          <path d="M12 9l3 3 2 7"/>
          <path d="M18 10l1 10"/>
          <path d="M7 9v4"/>
        </svg>`;
    case "alpinism":
      return `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 20L10 7l4 6 3-4 4 11H3z"/>
          <circle cx="15" cy="5" r="1.5" fill="currentColor" stroke="none"/>
          <path d="M14 8l2 2"/>
        </svg>`;
    default:
      return "";
  }
}

/**
 * Омогућава да претрага ради без обзира да ли корисник куца ћирилицом или латиницом.
 */
function normalizeSerbianText(text) {
  const cyrToLat = {
    а: "a",
    б: "b",
    в: "v",
    г: "g",
    д: "d",
    ђ: "dj",
    е: "e",
    ж: "z",
    з: "z",
    и: "i",
    ј: "j",
    к: "k",
    л: "l",
    љ: "lj",
    м: "m",
    н: "n",
    њ: "nj",
    о: "o",
    п: "p",
    р: "r",
    с: "s",
    т: "t",
    ћ: "c",
    у: "u",
    ф: "f",
    х: "h",
    ц: "c",
    ч: "c",
    џ: "dz",
    ш: "s",
    ć: "c",
    č: "c",
    ž: "z",
    š: "s",
    đ: "dj",
  };
  return text
    .toLowerCase()
    .split("")
    .map((ch) => cyrToLat[ch] || ch)
    .join("");
}

/**
 * Генерише локални SVG Data URI уколико екстерна фотографија није доступна.
 */
function buildScenicFallbackSvg(title, palette) {
  const [skyTop, skyBottom, mountainBack, mountainFront] = palette;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${skyTop}"/>
          <stop offset="100%" stop-color="${skyBottom}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <circle cx="650" cy="110" r="46" fill="#fff7d6" opacity="0.8"/>
      <path d="M0 370 L180 210 L320 310 L500 150 L680 290 L800 220 L800 500 L0 500 Z" fill="${mountainBack}"/>
      <path d="M0 420 L140 300 L290 385 L460 250 L640 375 L800 295 L800 500 L0 500 Z" fill="${mountainFront}"/>
      <text x="40" y="460" fill="#ffffff" font-family="sans-serif" font-size="28" font-weight="700" opacity="0.9">${title}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function attachImageFallbacks() {
  const palettes = {
    hero: ["#0b2b4a", "#5da9dd", "#1b4d7a", "#0c2c4a"],
    tara: ["#1b4d7a", "#87c5f0", "#184e42", "#0e362c"],
    kopaonik: ["#0f3a63", "#9fd2f8", "#2a5f8a", "#163c5e"],
    velebit: ["#08213a", "#6eb4e8", "#3c5268", "#1f2e3d"],
    fortress: ["#265c8f", "#b7defb", "#4d5d6d", "#2b3947"],
    default: ["#184e80", "#9dd2fa", "#245d8f", "#103456"],
  };

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function handleImgError() {
      if (this.dataset.fallbackApplied) return;
      this.dataset.fallbackApplied = "true";
      const key = this.dataset.fallback || "default";
      const palette = palettes[key] || palettes.default;
      this.src = buildScenicFallbackSvg(
        this.alt || "ПСК Челик Смедерево",
        palette,
      );
    });
  });
}

/* ==========================================================================
   3. ДИНАМИЧКО ГЕНЕРИСАЊЕ КАРТИЦА АКЦИЈА
   ========================================================================== */

function renderUpcomingActions(actions) {
  const grid = document.getElementById("actionsGrid");
  if (!grid) return;

  grid.innerHTML = "";

  actions.forEach((action) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "action-card reveal";
    card.setAttribute(
      "aria-label",
      `${action.destination} – ${action.activity}, ${action.day} ${action.month}. Кликни за детаље.`,
    );

    card.innerHTML = `
      <img
        src="${action.image}"
        alt="${action.imageAlt}"
        class="action-card-img"
        loading="lazy"
        data-fallback="${action.fallbackKey}"
      >
      <div class="action-card-gradient"></div>

      <div class="action-date-badge" aria-label="Датум акције ${action.day} ${action.month}">
        <span class="action-date-day">${action.day}</span>
        <span class="action-date-month">${action.month}</span>
      </div>

      <div class="action-type-badge" title="${action.activity}">
        ${getActivityBadgeSvg(action.iconType)}
      </div>

      <div class="action-card-body">
        <div class="action-meta-row">
          <span class="action-location-line">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
            </svg>
            <span>${action.destination}</span>
          </span>
          <span class="action-category-tag">${action.activity}</span>
        </div>
        <p class="action-short-desc">${action.shortDescription}</p>
        <span class="action-open-arrow" aria-hidden="true">→</span>
      </div>
    `;

    card.addEventListener("click", () => openActionModal(action));
    grid.appendChild(card);
  });

  attachImageFallbacks();
  observeRevealElements();
}

/* ==========================================================================
   4. МОДАЛ ЗА ДЕТАЉЕ АКЦИЈЕ
   ========================================================================== */

const actionModal = document.getElementById("actionModal");
const actionSignupForm = document.getElementById("actionSignupForm");
const actionSignupFeedback = document.getElementById("actionSignupFeedback");
const applyActionBtn = document.getElementById("applyActionBtn");

function openActionModal(action) {
  if (!actionModal) return;

  document.getElementById("modalActionImg").src = action.image;
  document.getElementById("modalActionImg").alt = action.imageAlt;
  document.getElementById("modalActionDate").textContent =
    `${action.day} ${action.month}`;
  document.getElementById("modalActionType").textContent = action.activity;
  document.getElementById("modalActionTitle").textContent =
    `${action.destination} – ${action.activity}`;
  document.getElementById("modalActionDesc").textContent =
    action.fullDescription;
  document.getElementById("modalActionLocation").textContent = action.location;
  document.getElementById("modalActionDifficulty").textContent =
    action.difficulty;
  document.getElementById("modalActionDuration").textContent = action.duration;
  document.getElementById("modalActionEquipment").textContent =
    action.equipment;

  // Ресет форме за пријаву
  actionSignupForm.hidden = true;
  actionSignupForm.reset();
  actionSignupFeedback.hidden = true;
  applyActionBtn.hidden = false;
  actionModal.dataset.currentAction = action.destination;

  actionModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeActionModal() {
  if (!actionModal || actionModal.hidden) return;
  actionModal.hidden = true;
  document.body.style.overflow = "";
}

function initActionModalEvents() {
  document
    .getElementById("closeActionModal")
    ?.addEventListener("click", closeActionModal);
  document
    .getElementById("closeActionModalSecondary")
    ?.addEventListener("click", closeActionModal);

  actionModal?.addEventListener("click", (e) => {
    if (e.target === actionModal) closeActionModal();
  });

  applyActionBtn?.addEventListener("click", () => {
    actionSignupForm.hidden = false;
    applyActionBtn.hidden = true;
    document.getElementById("signupName")?.focus();
  });

  actionSignupForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const destination = actionModal.dataset.currentAction || "акцију";

    actionSignupForm.hidden = true;
    actionSignupFeedback.textContent = `Хвала, ${name}! Ваша пријава за акцију „${destination}“ је успешно забележена. Водич ће вас ускоро контактирати.`;
    actionSignupFeedback.hidden = false;
  });
}

/* ==========================================================================
   5. ИНФО МОДАЛ (ЧЛАНСТВО, О НАМА, АКТИВНОСТИ, КОНТАКТ)
   ========================================================================== */

const infoModal = document.getElementById("infoModal");
const infoModalContent = document.getElementById("infoModalContent");

function openInfoModal(html) {
  if (!infoModal || !infoModalContent) return;
  infoModalContent.innerHTML = html;
  infoModal.hidden = false;
  document.body.style.overflow = "hidden";

  const contactForm = infoModalContent.querySelector("#contactQuickForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.outerHTML =
        '<div class="signup-feedback">Порука је успешно послата! Одговорићемо вам у најкраћем року на вашу имејл адресу.</div>';
    });
  }
}

function closeInfoModal() {
  if (!infoModal || infoModal.hidden) return;
  infoModal.hidden = true;
  document.body.style.overflow = "";
}

function initInfoModalTriggers() {
  document
    .getElementById("closeInfoModal")
    ?.addEventListener("click", closeInfoModal);
  infoModal?.addEventListener("click", (e) => {
    if (e.target === infoModal) closeInfoModal();
  });

  // Дугме "Како постати члан"
  document.getElementById("membershipBtn")?.addEventListener("click", () => {
    openInfoModal(`
      <h3 id="infoModalTitle">Како постати члан ПСК Челик Смедерево?</h3>
      <p>Учлањење у наше друштво је једноставно и отворено за све заљубљенике у природу, планинарење и оријентиринг.</p>
      <ul>
        <li>Попуните приступницу на редовном састанку друштва (четвртком од 19:00 у Смедереву) или нам пишите путем контакт форме.</li>
        <li>Уплатите годишњу чланарину Планинарског савеза Србије (добијате важећу планинарску картицу и маркицу).</li>
        <li>Придружите нам се на првој наредној акцији!</li>
      </ul>
      <p><strong>Контакт телефон:</strong> +381 (60) 6210361<br><strong>Имејл:</strong> info@pskcelik.rs<br><strong>Адреса:</strong> Карађорђева 43, Смедерево</p>
    `);
  });

  // Дугме "Сазнај више" у секцији О нама
  document.getElementById("aboutMoreBtn")?.addEventListener("click", () => {
    openInfoModal(`
      <h3 id="infoModalTitle">О друштву ПСК Челик Смедерево</h3>
      <p>ПСК Челик Смедерево већ деценијама негује планинарску културу, здрав живот и тимски дух у Подунавском округу и широм Србије.</p>
      <p>Наши лиценцирани водичи, инструктори и такмичари у оријентирингу сваке године реализују преко 40 акција – од породичних излета и школа планинарства до захтевних високогорских и алпинистичких успона.</p>
      <ul>
        <li>Члан Планинарског савеза Србије (ПСС)</li>
        <li>Активне секције за планинарење, високогорство, оријентиринг и алпинизам</li>
        <li>Окупљање чланова сваког четвртка у просторијама клуба</li>
      </ul>
    `);
  });

  // Дугме "Контакт"
  document
    .getElementById("openContactModalBtn")
    ?.addEventListener("click", () => {
      openInfoModal(`
      <h3 id="infoModalTitle">Контактирајте ПСК Челик Смедерево</h3>
      <p>Имате питање у вези са акцијама, опремом или учлањењем? Пошаљите нам поруку.</p>
      <form class="info-form" id="contactQuickForm">
        <input type="text" placeholder="Име и презиме" required>
        <input type="email" placeholder="Ваш имејл" required>
        <textarea rows="4" placeholder="Ваша порука..." required></textarea>
        <button type="submit" class="btn btn-primary">Пошаљи поруку</button>
      </form>
    `);
    });

  // Клик на картице у секцији "Наше активности"
  document.querySelectorAll(".activity-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.activity;
      const info = ACTIVITY_DETAILS[key];
      if (!info) return;
      const listHtml = info.highlights
        .map((item) => `<li>${item}</li>`)
        .join("");
      openInfoModal(`
        <h3 id="infoModalTitle">${info.title}</h3>
        <p>${info.description}</p>
        <ul>${listHtml}</ul>
      `);
    });
  });

  // Линк "Погледај све акције"
  document
    .getElementById("viewAllActionsBtn")
    ?.addEventListener("click", (e) => {
      e.preventDefault();
      const listHtml = UPCOMING_ACTIONS.map(
        (a) => `
      <button type="button" class="search-result-item" data-action-id="${a.id}">
        <div>
          <strong>${a.destination} – ${a.activity}</strong>
          <span>${a.day} ${a.month} • ${a.location}</span>
        </div>
        <span>Детаљи →</span>
      </button>`,
      ).join("");

      openInfoModal(`
      <h3 id="infoModalTitle">Календар предстојећих акција</h3>
      <p>Изаберите акцију за детаљан преглед руте, опреме и пријаву:</p>
      <div class="search-results">${listHtml}</div>
    `);

      infoModalContent
        .querySelectorAll("[data-action-id]")
        .forEach((itemBtn) => {
          itemBtn.addEventListener("click", () => {
            const found = UPCOMING_ACTIONS.find(
              (a) => a.id === itemBtn.dataset.actionId,
            );
            closeInfoModal();
            if (found) openActionModal(found);
          });
        });
    });
}

/* ==========================================================================
   6. ПРЕТРАГА АКЦИЈА И АКТИВНОСТИ
   ========================================================================== */

const searchModal = document.getElementById("searchModal");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

function renderSearchResults(query) {
  const q = normalizeSerbianText(query.trim());
  const matches = UPCOMING_ACTIONS.filter((a) => {
    const searchable = normalizeSerbianText(
      `${a.destination} ${a.activity} ${a.shortDescription} ${a.location}`,
    );
    return searchable.includes(q);
  });

  if (matches.length === 0) {
    searchResults.innerHTML = "<p>Нема пронађених акција за задати појам.</p>";
    return;
  }

  searchResults.innerHTML = "";
  matches.forEach((action) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "search-result-item";
    btn.innerHTML = `
      <div>
        <strong>${action.destination} – ${action.activity}</strong>
        <span>${action.day} ${action.month} • ${action.location}</span>
      </div>
      <span>Отвори →</span>
    `;
    btn.addEventListener("click", () => {
      closeSearchModal();
      openActionModal(action);
    });
    searchResults.appendChild(btn);
  });
}

function openSearchModal() {
  if (!searchModal) return;
  searchModal.hidden = false;
  document.body.style.overflow = "hidden";
  searchInput.value = "";
  renderSearchResults("");
  setTimeout(() => searchInput.focus(), 50);
}

function closeSearchModal() {
  if (!searchModal || searchModal.hidden) return;
  searchModal.hidden = true;
  document.body.style.overflow = "";
}

function initSearchEvents() {
  document
    .getElementById("searchToggleBtn")
    ?.addEventListener("click", openSearchModal);
  document
    .getElementById("closeSearchModal")
    ?.addEventListener("click", closeSearchModal);
  searchModal?.addEventListener("click", (e) => {
    if (e.target === searchModal) closeSearchModal();
  });
  searchInput?.addEventListener("input", (e) =>
    renderSearchResults(e.target.value),
  );
}

/* ==========================================================================
   7. LIGHTBOX ГАЛЕРИЈА
   ========================================================================== */

const galleryLightbox = document.getElementById("galleryLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
let galleryItems = [];
let currentLightboxIndex = 0;

function showLightboxSlide(index) {
  if (galleryItems.length === 0) return;
  currentLightboxIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentLightboxIndex];
  const img = item.querySelector("img");
  const caption = item.querySelector(".gallery-caption");

  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = caption ? caption.textContent : img.alt;
}

function openLightbox(index) {
  if (!galleryLightbox) return;
  showLightboxSlide(index);
  galleryLightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!galleryLightbox || galleryLightbox.hidden) return;
  galleryLightbox.hidden = true;
  document.body.style.overflow = "";
}

function initGalleryLightbox() {
  galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  document
    .getElementById("openGalleryFirstBtn")
    ?.addEventListener("click", () => openLightbox(0));
  document
    .getElementById("lightboxClose")
    ?.addEventListener("click", closeLightbox);
  document
    .getElementById("lightboxPrev")
    ?.addEventListener("click", () =>
      showLightboxSlide(currentLightboxIndex - 1),
    );
  document
    .getElementById("lightboxNext")
    ?.addEventListener("click", () =>
      showLightboxSlide(currentLightboxIndex + 1),
    );

  galleryLightbox?.addEventListener("click", (e) => {
    if (e.target === galleryLightbox) closeLightbox();
  });
}

/* ==========================================================================
   8. НАВИГАЦИЈА, STICKY ХЕДЕР, BACK TO TOP И SCROLL REVEAL
   ========================================================================== */

function initNavigationAndScroll() {
  const header = document.getElementById("siteHeader");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mainNav = document.getElementById("mainNav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const backToTopBtn = document.getElementById("backToTopBtn");
  const sections = Array.from(
    document.querySelectorAll("main section[id], #kontakt"),
  );

  // Мобилни мени
  function closeMobileMenu() {
    hamburgerBtn?.classList.remove("is-open");
    mainNav?.classList.remove("is-open");
    hamburgerBtn?.setAttribute("aria-expanded", "false");
  }

  hamburgerBtn?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    hamburgerBtn.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  // Ефекти при скроловању: сенка хедера, back-to-top и активна секција
  function onScroll() {
    const scrollY = window.scrollY;

    header?.classList.toggle("scrolled", scrollY > 24);
    backToTopBtn?.classList.toggle("visible", scrollY > 420);

    let currentId = "pocetna";
    const offset = 150;

    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const hrefId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", hrefId === currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function observeRevealElements() {
  const reveals = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   9. ГЛОБАЛНЕ ТАСТАТУРНЕ ПРЕЧИЦЕ (Escape, стрелице за Lightbox)
   ========================================================================== */

function initKeyboardShortcuts() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeActionModal();
      closeInfoModal();
      closeSearchModal();
      closeLightbox();
    } else if (galleryLightbox && !galleryLightbox.hidden) {
      if (e.key === "ArrowLeft") showLightboxSlide(currentLightboxIndex - 1);
      if (e.key === "ArrowRight") showLightboxSlide(currentLightboxIndex + 1);
    }
  });
}

/* ==========================================================================
   10. ИНИЦИЈАЛИЗАЦИЈА АПЛИКАЦИЈЕ
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  attachImageFallbacks();
  renderUpcomingActions(UPCOMING_ACTIONS);
  initNavigationAndScroll();
  initActionModalEvents();
  initInfoModalTriggers();
  initSearchEvents();
  initGalleryLightbox();
  initKeyboardShortcuts();
  observeRevealElements();
});
