const GUEST_INDEX_HTML = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n  <meta name=\"theme-color\" content=\"#221136\" />\n  <title>Restaurant Allergen Guide</title>\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n  <link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap\" rel=\"stylesheet\">\n  <link rel=\"stylesheet\" href=\"styles.css\" />\n</head>\n<body>\n  <div class=\"app-shell\">\n    <header class=\"hero\" aria-labelledby=\"page-title\">\n      <nav class=\"topbar\" aria-label=\"Site header\">\n        <a class=\"logo\" href=\"#top\" aria-label=\"Restaurant Allergen Guide Home\">\n          <span class=\"logo-mark\">A</span>\n          <span class=\"logo-text\" data-restaurant-name>Restaurant Name</span>\n        </a>\n        <button class=\"ghost-button\" id=\"reset-button\" type=\"button\">Reset</button>\n      </nav>\n\n      <section class=\"hero-card\" id=\"top\">\n        <div class=\"hero-copy\">\n          <p class=\"restaurant-label\" data-restaurant-name>Restaurant Name</p>\n          <h1 id=\"page-title\">Find allergy-friendly menu options fast.</h1>\n          <p class=\"hero-subtitle\">\n            Tap an allergen, or multiple allergens, below to instantly see which menu items are clear, contain it, or may involve cross contamination.\n          </p>\n        </div>\n\n        <div class=\"hero-panel\" aria-label=\"Current selection summary\">\n          <span class=\"panel-label\">Selected allergen(s)</span>\n          <strong id=\"selected-allergen\">None selected</strong>\n          <span class=\"panel-note\" id=\"selected-note\">Select one or more allergens to begin.</span>\n        </div>\n      </section>\n    </header>\n\n    <main class=\"content\">\n      <section class=\"controls-card\" aria-labelledby=\"allergen-heading\">\n        <div class=\"section-heading\">\n          <div>\n            <p class=\"eyebrow\">Step 1</p>\n            <h2 id=\"allergen-heading\">Choose an allergen</h2>\n          </div>\n          <span class=\"small-pill\" id=\"item-total\">0 menu items</span>\n        </div>\n\n        <div class=\"allergen-grid\" id=\"allergen-buttons\" role=\"list\" aria-label=\"Allergen filters\"></div>\n\n        <div class=\"selected-chips-wrap\" aria-live=\"polite\">\n          <div class=\"selected-chips-header\">\n            <span>Selected allergen(s)</span>\n            <button class=\"clear-selection-button\" id=\"clear-selection-button\" type=\"button\">Clear all</button>\n          </div>\n          <div class=\"selected-chips\" id=\"selected-chips\">\n            <span class=\"empty-chip-message\">No allergens selected yet.</span>\n          </div>\n        </div>\n      </section>\n\n      <section class=\"status-grid\" aria-label=\"Allergen counts\">\n        <article class=\"stat-card safe-stat\">\n          <span class=\"stat-label\">Clear</span>\n          <strong id=\"free-count\">0</strong>\n          <span class=\"stat-caption\">items without the selected allergen(s)</span>\n        </article>\n        <article class=\"stat-card caution-stat\">\n          <span class=\"stat-label\">Cross contamination</span>\n          <strong id=\"cross-count\">0</strong>\n          <span class=\"stat-caption\">items with possible cross-contact</span>\n        </article>\n        <article class=\"stat-card danger-stat\">\n          <span class=\"stat-label\">Contains</span>\n          <strong id=\"contains-count\">0</strong>\n          <span class=\"stat-caption\">items that contain selected allergen(s)</span>\n        </article>\n      </section>\n\n      <section class=\"results-shell\" aria-labelledby=\"results-heading\">\n        <div class=\"section-heading results-heading-row\">\n          <div>\n            <p class=\"eyebrow\">Step 2</p>\n            <h2 id=\"results-heading\">Review your results</h2>\n          </div>\n        </div>\n\n        <div class=\"results-grid\">\n          <article class=\"result-card free-card\">\n            <header class=\"result-card-header\">\n              <div>\n                <p class=\"card-kicker\">May be options</p>\n                <h3>Does not contain selected allergen(s)</h3>\n              </div>\n              <span class=\"result-count\" id=\"free-count-small\">0</span>\n            </header>\n            <div class=\"result-list\" id=\"free-list\"></div>\n          </article>\n\n          <article class=\"result-card cross-card\">\n            <header class=\"result-card-header\">\n              <div>\n                <p class=\"card-kicker\">Ask server</p>\n                <h3>Possible cross contamination</h3>\n              </div>\n              <span class=\"result-count\" id=\"cross-count-small\">0</span>\n            </header>\n            <div class=\"result-list\" id=\"cross-list\"></div>\n          </article>\n\n          <article class=\"result-card contains-card\">\n            <header class=\"result-card-header\">\n              <div>\n                <p class=\"card-kicker\">Avoid</p>\n                <h3>Contains selected allergen(s)</h3>\n              </div>\n              <span class=\"result-count\" id=\"contains-count-small\">0</span>\n            </header>\n            <div class=\"result-list\" id=\"contains-list\"></div>\n          </article>\n        </div>\n      </section>\n\n      <section class=\"disclaimer\" aria-label=\"Allergy disclaimer\">\n        <strong>Important:</strong>\n        <span id=\"disclaimer-text\">Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible.</span>\n      </section>\n    </main>\n  </div>\n\n  <div class=\"sticky-results-bar\" id=\"sticky-results-bar\" aria-live=\"polite\">\n    <div class=\"sticky-results-copy\">\n      <strong id=\"selected-count-label\">No allergens selected</strong>\n      <span>Select all allergens that apply, then review your results.</span>\n    </div>\n    <button class=\"view-results-button\" id=\"view-results-button\" type=\"button\">View Results</button>\n  </div>\n\n  <script src=\"menu-data.js\"></script>\n  <script src=\"script.js\"></script>\n</body>\n</html>\n";
const GUEST_STYLES_CSS = ":root {\n  --caution: #f2c14e;\n  --caution-2: #ffe7a3;\n  --bg: #09050f;\n  --surface: rgba(255, 255, 255, 0.075);\n  --purple: #2b1243;\n  --purple-2: #42185f;\n  --yellow: #d5a019;\n  --yellow-2: #f0c960;\n  --red: #8e2018;\n  --red-2: #ff7666;\n  --safe: #40d98f;\n  --safe-2: #a7f3c1;\n  --text: #fffaf4;\n  --muted: #cabde5;\n  --muted-2: #9f92be;\n  --border: rgba(255, 255, 255, 0.13);\n  --border-strong: rgba(255, 255, 255, 0.22);\n  --shadow: 0 24px 70px rgba(0, 0, 0, 0.45);\n  --radius-lg: 28px;\n  --radius-pill: 999px;\n}\n\n* { box-sizing: border-box; }\nhtml { scroll-behavior: smooth; }\n\nbody {\n  margin: 0;\n  min-height: 100vh;\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  color: var(--text);\n  background:\n    radial-gradient(circle at 12% 0%, rgba(213, 160, 25, 0.26), transparent 28rem),\n    radial-gradient(circle at 88% 12%, rgba(142, 32, 24, 0.38), transparent 26rem),\n    radial-gradient(circle at 50% -8%, rgba(98, 38, 142, 0.55), transparent 34rem),\n    linear-gradient(145deg, #07030d 0%, #13081e 48%, #08040d 100%);\n  background-attachment: fixed;\n  padding-bottom: 112px;\n}\n\nbody::before {\n  content: \"\";\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  opacity: 0.25;\n  background-image:\n    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);\n  background-size: 46px 46px;\n  mask-image: linear-gradient(to bottom, black, transparent 75%);\n}\n\nbutton { font: inherit; }\nbutton, a { -webkit-tap-highlight-color: transparent; }\n\n.app-shell {\n  position: relative;\n  z-index: 1;\n  width: min(1120px, 100%);\n  margin: 0 auto;\n  padding: 18px 16px 40px;\n}\n\n.topbar {\n  position: sticky;\n  top: 12px;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 16px;\n  padding: 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  background: rgba(9, 5, 15, 0.68);\n  backdrop-filter: blur(22px);\n  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.25);\n}\n\n.logo {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--text);\n  text-decoration: none;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.logo-mark {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  color: #21102d;\n  background: linear-gradient(145deg, #ffe28a 0%, var(--yellow) 48%, #b12a21 100%);\n  box-shadow: 0 12px 30px rgba(213, 160, 25, 0.2);\n}\n\n.logo-text {\n  font-size: 0.95rem;\n  max-width: 54vw;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ghost-button {\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  color: var(--text);\n  background: rgba(255, 255, 255, 0.06);\n  padding: 10px 14px;\n  cursor: pointer;\n  font-weight: 700;\n}\n\n.hero-card, .controls-card, .result-card, .stat-card, .disclaimer {\n  border: 1px solid var(--border);\n  background: linear-gradient(160deg, rgba(255, 255, 255, 0.105), rgba(255, 255, 255, 0.045));\n  backdrop-filter: blur(22px);\n  box-shadow: var(--shadow);\n}\n\n.hero-card {\n  display: grid;\n  gap: 18px;\n  grid-template-columns: 1fr;\n  align-items: stretch;\n  overflow: hidden;\n  padding: 22px;\n  border-radius: 34px;\n}\n\n.eyebrow {\n  margin: 0 0 8px;\n  color: var(--yellow-2);\n  font-size: 0.74rem;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n\n.restaurant-label {\n  display: inline-flex;\n  width: fit-content;\n  margin: 0 0 10px;\n  padding: 8px 12px;\n  border: 1px solid rgba(240, 201, 96, 0.42);\n  border-radius: var(--radius-pill);\n  color: #fff8dd;\n  background: linear-gradient(135deg, rgba(213, 160, 25, 0.23), rgba(142, 32, 24, 0.16));\n  font-size: 0.82rem;\n  font-weight: 900;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n\nh1, h2, h3, p { margin-top: 0; }\nh1 {\n  max-width: 760px;\n  margin-bottom: 12px;\n  font-size: clamp(2.2rem, 9vw, 5.7rem);\n  line-height: 0.92;\n  letter-spacing: -0.075em;\n}\n\n.hero-subtitle {\n  max-width: 660px;\n  margin-bottom: 0;\n  color: var(--muted);\n  font-size: clamp(1rem, 2vw, 1.2rem);\n  line-height: 1.6;\n}\n\n.hero-panel {\n  position: relative;\n  display: grid;\n  align-content: end;\n  min-height: 190px;\n  overflow: hidden;\n  padding: 22px;\n  border-radius: 26px;\n  background:\n    radial-gradient(circle at top right, rgba(255, 224, 138, 0.46), transparent 12rem),\n    linear-gradient(145deg, rgba(142, 32, 24, 0.74), rgba(43, 18, 67, 0.9));\n  border: 1px solid rgba(255, 255, 255, 0.16);\n}\n\n.panel-label, .panel-note {\n  position: relative;\n  color: rgba(255, 250, 244, 0.74);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n\n.hero-panel strong {\n  position: relative;\n  display: block;\n  margin: 10px 0;\n  font-size: clamp(2rem, 10vw, 4rem);\n  line-height: 0.92;\n  letter-spacing: -0.055em;\n}\n\n.content { display: grid; gap: 16px; margin-top: 16px; }\n.controls-card { padding: 18px; border-radius: var(--radius-lg); }\n\n.section-heading {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 14px;\n}\n\n.section-heading h2 {\n  margin: 0;\n  font-size: clamp(1.35rem, 4vw, 2.1rem);\n  letter-spacing: -0.045em;\n}\n\n.small-pill {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  min-height: 34px;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  color: var(--muted);\n  background: rgba(255, 255, 255, 0.055);\n  font-size: 0.82rem;\n  font-weight: 800;\n}\n\n.allergen-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n\n.allergen-button {\n  position: relative;\n  min-height: 56px;\n  overflow: hidden;\n  border: 1px solid var(--border);\n  border-radius: 18px;\n  padding: 13px 13px 13px 44px;\n  color: var(--text);\n  background: rgba(255, 255, 255, 0.055);\n  text-align: left;\n  cursor: pointer;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.allergen-button::before {\n  content: \"\";\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  width: 18px;\n  height: 18px;\n  transform: translateY(-50%);\n  border-radius: 50%;\n  background: linear-gradient(145deg, var(--purple-2), var(--red));\n  box-shadow: inset 0 0 0 5px rgba(255, 255, 255, 0.16);\n}\n\n.allergen-button.active {\n  color: #21102d;\n  border-color: rgba(255, 255, 255, 0.44);\n  background: linear-gradient(145deg, #ffeaa2 0%, var(--yellow) 42%, #bf3329 100%);\n  box-shadow: 0 18px 40px rgba(213, 160, 25, 0.18);\n}\n\n.selected-chips-wrap {\n  display: grid;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 14px;\n  border-radius: 20px;\n  border: 1px solid var(--border);\n  background: rgba(0, 0, 0, 0.18);\n}\n\n.selected-chips-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  color: var(--muted);\n  font-size: 0.78rem;\n  font-weight: 900;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n\n.clear-selection-button {\n  color: #fff7f5;\n  background: linear-gradient(135deg, #c0392b, #8c1c13);\n  border: 1px solid rgba(255, 205, 198, 0.58);\n  border-radius: var(--radius-pill);\n  padding: 7px 10px;\n  cursor: pointer;\n  font-size: 0.72rem;\n  font-weight: 900;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n\n.selected-chips { display: flex; flex-wrap: wrap; gap: 8px; min-height: 36px; align-items: center; overflow: visible; }\n\n.selected-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  max-width: 100%;\n  border: 1px solid rgba(255, 255, 255, 0.34);\n  border-radius: var(--radius-pill);\n  padding: 8px 10px 8px 12px;\n  color: #21102d;\n  background: linear-gradient(145deg, #ffeaa2 0%, var(--yellow) 45%, #bf3329 100%);\n  cursor: pointer;\n  font-size: 0.84rem;\n  font-weight: 900;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n\n.selected-chip strong {\n  display: grid;\n  place-items: center;\n  width: 19px;\n  height: 19px;\n  border-radius: 50%;\n  color: #ffeaa2;\n  background: rgba(33, 16, 45, 0.9);\n  line-height: 1;\n}\n\n.empty-chip-message { color: var(--muted-2); font-size: 0.92rem; }\n\n.status-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }\n\n.stat-card { display: grid; gap: 4px; min-height: 130px; padding: 18px; border-radius: 26px; }\n.stat-label, .stat-caption { color: var(--muted); font-weight: 700; }\n.stat-label { font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; }\n.stat-card strong { display: block; font-size: clamp(2.25rem, 11vw, 4rem); line-height: 0.95; letter-spacing: -0.07em; }\n.stat-caption { margin-top: auto; font-size: 0.82rem; }\n\n.danger-stat { background: radial-gradient(circle at 90% 0%, rgba(255,118,102,.28), transparent 10rem), linear-gradient(160deg, rgba(142,32,24,.34), rgba(255,255,255,.045)); }\n.safe-stat { background: radial-gradient(circle at 90% 0%, rgba(64,217,143,.34), transparent 10rem), linear-gradient(160deg, rgba(64,217,143,.18), rgba(255,255,255,.045)); }\n.caution-stat { background: radial-gradient(circle at 90% 0%, rgba(242,193,78,.34), transparent 10rem), linear-gradient(160deg, rgba(242,193,78,.18), rgba(255,255,255,.045)); }\n\n.results-shell { display: grid; gap: 14px; }\n.results-heading-row { align-items: center; margin-bottom: 0; }\n.results-grid { display: grid; grid-template-columns: 1fr; gap: 14px; }\n.result-card { overflow: hidden; border-radius: var(--radius-lg); }\n\n.result-card-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 18px;\n  border-bottom: 1px solid var(--border);\n}\n\n.card-kicker {\n  margin: 0 0 5px;\n  color: var(--muted-2);\n  font-size: 0.72rem;\n  font-weight: 900;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n\n.result-card h3 { margin: 0; font-size: 1.18rem; letter-spacing: -0.04em; }\n.result-count {\n  display: grid;\n  place-items: center;\n  min-width: 44px;\n  height: 44px;\n  border-radius: 15px;\n  font-size: 1.15rem;\n  font-weight: 900;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid var(--border);\n}\n\n.contains-card .result-count { color: #ffd4cf; }\n.free-card .result-count { color: var(--safe-2); }\n.cross-card .result-count { color: var(--caution-2); }\n\n.result-list { display: grid; gap: 10px; padding: 14px; }\n.category-group { border: 1px solid rgba(255,255,255,.1); border-radius: 20px; background: rgba(0,0,0,.16); overflow: hidden; }\n.category-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 13px; background: rgba(255,255,255,.045); }\n.category-title { margin: 0; color: var(--text); font-size: 0.83rem; font-weight: 900; letter-spacing: 0.07em; text-transform: uppercase; }\n.category-count { color: var(--muted); font-size: 0.72rem; font-weight: 800; white-space: nowrap; }\n\n.item-list { display: grid; gap: 1px; margin: 0; padding: 0; list-style: none; }\n.item-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 13px; background: rgba(255,255,255,.022); }\n.item-copy { display: grid; gap: 4px; min-width: 0; }\n.item-name { font-weight: 700; line-height: 1.35; }\n.item-description { display: block; color: var(--muted); font-size: 0.82rem; line-height: 1.35; }\n\n.item-badge {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 34px;\n  min-height: 28px;\n  padding: 5px 9px;\n  border-radius: var(--radius-pill);\n  font-size: 0.7rem;\n  font-weight: 900;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n\n.contains-card .item-badge { color: #ffe2de; background: rgba(142,32,24,.35); border: 1px solid rgba(255,118,102,.35); }\n.free-card .item-badge { color: #d9ffe8; background: rgba(64,217,143,.16); border: 1px solid rgba(64,217,143,.38); }\n.cross-card .item-badge { color: #fff4cf; background: rgba(242,193,78,.18); border: 1px solid rgba(242,193,78,.46); }\n\n.empty-state { padding: 22px; color: var(--muted); text-align: center; line-height: 1.5; }\n\n.disclaimer {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  padding: 16px;\n  border-radius: 22px;\n  color: var(--muted);\n  line-height: 1.5;\n}\n\n.disclaimer strong { color: var(--yellow-2); white-space: nowrap; }\n\n.sticky-results-bar {\n  position: fixed;\n  left: 50%;\n  bottom: 16px;\n  transform: translateX(-50%) translateY(130%);\n  z-index: 50;\n  width: min(920px, calc(100% - 24px));\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 12px;\n  border: 1px solid rgba(255,255,255,.14);\n  border-radius: 24px;\n  background: rgba(20,9,32,.92);\n  box-shadow: 0 22px 70px rgba(0,0,0,.55);\n  backdrop-filter: blur(18px);\n  opacity: 0;\n  pointer-events: none;\n  transition: transform .24s ease, opacity .24s ease;\n}\n\n.sticky-results-bar.visible { transform: translateX(-50%) translateY(0); opacity: 1; pointer-events: auto; }\n.sticky-results-copy { display: grid; gap: 2px; min-width: 0; }\n.sticky-results-copy strong { color: var(--yellow-2); font-size: .92rem; }\n.sticky-results-copy span { color: var(--muted); font-size: .78rem; line-height: 1.25; }\n\n.view-results-button {\n  border: 0;\n  border-radius: 999px;\n  padding: 12px 18px;\n  white-space: nowrap;\n  font-weight: 800;\n  color: #20112d;\n  background: linear-gradient(135deg, var(--yellow-2), var(--yellow));\n  cursor: pointer;\n}\n\n@media (min-width: 680px) {\n  .app-shell { padding: 24px 24px 54px; }\n  .hero-card { grid-template-columns: minmax(0, 1.55fr) minmax(280px, .65fr); padding: 28px; }\n  .allergen-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}\n\n@media (min-width: 960px) {\n  .results-grid { grid-template-columns: 1fr 1fr 1fr; align-items: start; }\n  .allergen-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }\n}\n\n@media (max-width: 720px) { .status-grid { grid-template-columns: 1fr; } }\n@media (max-width: 460px) {\n  .app-shell { padding-left: 12px; padding-right: 12px; }\n  .logo-text { display: none; }\n  .hero-card, .controls-card { border-radius: 26px; }\n  .hero-card { padding: 18px; }\n  .hero-panel { min-height: 148px; }\n  .allergen-grid { grid-template-columns: 1fr; }\n  .section-heading { display: grid; }\n  .small-pill { width: fit-content; }\n}\n";
const GUEST_SCRIPT_JS = "const state = { selectedAllergens: [] };\n\nconst elements = {\n  buttons: document.getElementById(\"allergen-buttons\"),\n  selectedAllergen: document.getElementById(\"selected-allergen\"),\n  selectedNote: document.getElementById(\"selected-note\"),\n  itemTotal: document.getElementById(\"item-total\"),\n  reset: document.getElementById(\"reset-button\"),\n  clearSelection: document.getElementById(\"clear-selection-button\"),\n  selectedChips: document.getElementById(\"selected-chips\"),\n  containsCount: document.getElementById(\"contains-count\"),\n  crossCount: document.getElementById(\"cross-count\"),\n  freeCount: document.getElementById(\"free-count\"),\n  containsCountSmall: document.getElementById(\"contains-count-small\"),\n  crossCountSmall: document.getElementById(\"cross-count-small\"),\n  freeCountSmall: document.getElementById(\"free-count-small\"),\n  containsList: document.getElementById(\"contains-list\"),\n  crossList: document.getElementById(\"cross-list\"),\n  freeList: document.getElementById(\"free-list\"),\n  stickyResultsBar: document.getElementById(\"sticky-results-bar\"),\n  viewResultsButton: document.getElementById(\"view-results-button\"),\n  selectedCountLabel: document.getElementById(\"selected-count-label\")\n};\n\nfunction init() {\n  const name = RESTAURANT_INFO.name || \"Restaurant\";\n  document.title = `${name} Allergen Guide`;\n  document.querySelectorAll(\"[data-restaurant-name]\").forEach(node => node.textContent = name);\n  document.querySelector(\".logo\")?.setAttribute(\"aria-label\", `${name} Allergen Guide Home`);\n  document.getElementById(\"disclaimer-text\").textContent = RESTAURANT_INFO.disclaimer || \"Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible.\";\n  elements.itemTotal.textContent = `${MENU_ITEMS.length} menu items`;\n  renderButtons();\n  bindEvents();\n  render();\n}\n\nfunction renderButtons() {\n  elements.buttons.innerHTML = \"\";\n  ALLERGENS.forEach(allergen => {\n    const button = document.createElement(\"button\");\n    button.type = \"button\";\n    button.className = \"allergen-button\";\n    button.dataset.allergen = allergen;\n    button.setAttribute(\"aria-pressed\", \"false\");\n    button.textContent = allergen;\n    button.addEventListener(\"click\", () => {\n      toggleAllergen(allergen);\n      render();\n    });\n    elements.buttons.appendChild(button);\n  });\n}\n\nfunction bindEvents() {\n  elements.reset.addEventListener(\"click\", clearSelections);\n  elements.clearSelection.addEventListener(\"click\", clearSelections);\n  elements.viewResultsButton.addEventListener(\"click\", () => {\n    document.getElementById(\"results-heading\").scrollIntoView({ behavior: \"smooth\", block: \"start\" });\n  });\n}\n\nfunction toggleAllergen(allergen) {\n  if (state.selectedAllergens.includes(allergen)) {\n    state.selectedAllergens = state.selectedAllergens.filter(item => item !== allergen);\n  } else {\n    state.selectedAllergens = [...state.selectedAllergens, allergen];\n  }\n}\n\nfunction getItemStatus(item, selected) {\n  if (!selected.length) return \"none\";\n  if (selected.some(allergen => item.allergens.includes(allergen))) return \"contains\";\n  if (selected.some(allergen => (item.crossContamination || []).includes(allergen))) return \"cross\";\n  return \"clear\";\n}\n\nfunction render() {\n  updateActiveButtons();\n  updateStickyResultsBar();\n  renderSelectedChips();\n\n  const selected = state.selectedAllergens;\n  const selectedLabel = formatSelectedAllergens(selected);\n\n  const contains = selected.length ? MENU_ITEMS.filter(item => getItemStatus(item, selected) === \"contains\") : [];\n  const cross = selected.length ? MENU_ITEMS.filter(item => getItemStatus(item, selected) === \"cross\") : [];\n  const free = selected.length ? MENU_ITEMS.filter(item => getItemStatus(item, selected) === \"clear\") : [];\n\n  elements.selectedAllergen.textContent = selectedLabel;\n  elements.selectedNote.textContent = selected.length ? `Showing ${selectedLabel} results` : \"Select one or more allergens to begin.\";\n\n  updateCount(elements.freeCount, free.length);\n  updateCount(elements.crossCount, cross.length);\n  updateCount(elements.containsCount, contains.length);\n  elements.freeCountSmall.textContent = free.length;\n  elements.crossCountSmall.textContent = cross.length;\n  elements.containsCountSmall.textContent = contains.length;\n\n  renderGroupedItems(elements.freeList, free, \"Clear\", selected.length ? \"No items are listed without the selected allergen(s).\" : \"Select one or more allergens to see items that do not contain them.\");\n  renderGroupedItems(elements.crossList, cross, \"Cross Contamination\", selected.length ? \"No items are marked for cross contamination with the selected allergen(s).\" : \"Select one or more allergens to see possible cross contamination items.\");\n  renderGroupedItems(elements.containsList, contains, \"Contains\", selected.length ? \"No items contain the selected allergen(s).\" : \"Select one or more allergens to see items that contain them.\");\n}\n\nfunction clearSelections() {\n  state.selectedAllergens = [];\n  render();\n}\n\nfunction removeAllergen(allergen) {\n  state.selectedAllergens = state.selectedAllergens.filter(item => item !== allergen);\n  render();\n}\n\nfunction renderSelectedChips() {\n  elements.selectedChips.innerHTML = \"\";\n  if (!state.selectedAllergens.length) {\n    const empty = document.createElement(\"span\");\n    empty.className = \"empty-chip-message\";\n    empty.textContent = \"No allergens selected yet.\";\n    elements.selectedChips.appendChild(empty);\n    elements.clearSelection.disabled = true;\n    return;\n  }\n\n  elements.clearSelection.disabled = false;\n  state.selectedAllergens.forEach(allergen => {\n    const chip = document.createElement(\"button\");\n    chip.type = \"button\";\n    chip.className = \"selected-chip\";\n    chip.setAttribute(\"aria-label\", `Remove ${allergen}`);\n    chip.innerHTML = `<span>${allergen}</span><strong aria-hidden=\"true\">\u00d7</strong>`;\n    chip.addEventListener(\"click\", () => removeAllergen(allergen));\n    elements.selectedChips.appendChild(chip);\n  });\n}\n\nfunction updateStickyResultsBar() {\n  const count = state.selectedAllergens.length;\n  if (!count) {\n    elements.stickyResultsBar.classList.remove(\"visible\");\n    elements.selectedCountLabel.textContent = \"No allergens selected\";\n    return;\n  }\n  elements.stickyResultsBar.classList.add(\"visible\");\n  elements.selectedCountLabel.textContent = `${count} allergen${count === 1 ? \"\" : \"s\"} selected`;\n}\n\nfunction updateActiveButtons() {\n  document.querySelectorAll(\".allergen-button\").forEach(button => {\n    const active = state.selectedAllergens.includes(button.dataset.allergen);\n    button.classList.toggle(\"active\", active);\n    button.setAttribute(\"aria-pressed\", active ? \"true\" : \"false\");\n  });\n}\n\nfunction formatSelectedAllergens(selected) {\n  if (!selected.length) return \"None selected\";\n  if (selected.length <= 2) return selected.join(\" + \");\n  return `${selected.slice(0, 2).join(\" + \")} + ${selected.length - 2} more`;\n}\n\nfunction updateCount(element, count) { element.textContent = count; }\n\nfunction renderGroupedItems(container, items, badgeText, emptyText) {\n  container.innerHTML = \"\";\n  if (!items.length) {\n    const empty = document.createElement(\"div\");\n    empty.className = \"empty-state\";\n    empty.textContent = emptyText;\n    container.appendChild(empty);\n    return;\n  }\n\n  const grouped = groupByCategory(items);\n  Object.keys(grouped).forEach(category => {\n    const group = document.createElement(\"section\");\n    group.className = \"category-group\";\n\n    const header = document.createElement(\"div\");\n    header.className = \"category-header\";\n\n    const title = document.createElement(\"h4\");\n    title.className = \"category-title\";\n    title.textContent = category;\n\n    const count = document.createElement(\"span\");\n    count.className = \"category-count\";\n    count.textContent = `${grouped[category].length} item${grouped[category].length === 1 ? \"\" : \"s\"}`;\n\n    const list = document.createElement(\"ul\");\n    list.className = \"item-list\";\n\n    grouped[category].slice().sort((a, b) => a.name.localeCompare(b.name)).forEach(item => {\n      const row = document.createElement(\"li\");\n      row.className = \"item-row\";\n\n      const itemCopy = document.createElement(\"span\");\n      itemCopy.className = \"item-copy\";\n\n      const name = document.createElement(\"span\");\n      name.className = \"item-name\";\n      name.textContent = item.name;\n      itemCopy.appendChild(name);\n\n      if (item.description) {\n        const description = document.createElement(\"span\");\n        description.className = \"item-description\";\n        description.textContent = item.description;\n        itemCopy.appendChild(description);\n      }\n\n      const badge = document.createElement(\"span\");\n      badge.className = \"item-badge\";\n      badge.textContent = badgeText;\n\n      row.appendChild(itemCopy);\n      row.appendChild(badge);\n      list.appendChild(row);\n    });\n\n    header.append(title, count);\n    group.append(header, list);\n    container.appendChild(group);\n  });\n}\n\nfunction groupByCategory(items) {\n  return items.reduce((acc, item) => {\n    if (!acc[item.category]) acc[item.category] = [];\n    acc[item.category].push(item);\n    return acc;\n  }, {});\n}\n\ninit();\n";

const STATUS_OPTIONS = ["Clear", "Cross Contamination", "Contains"];
const state = { sections: [] };

const el = (id) => document.getElementById(id);

function getAllergens() {
  return el("allergensInput").value.split(",").map(a => a.trim()).filter(Boolean);
}

function showToast(message) {
  const toast = el("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

function emptyItem() {
  const statuses = {};
  getAllergens().forEach(a => statuses[a] = "Clear");
  return { name: "", description: "", statuses };
}

function addSection(name = "New Section", items = null) {
  state.sections.push({ name, items: items || [emptyItem()] });
  renderSections();
  refreshPreview();
}

function addItem(sectionIndex) {
  state.sections[sectionIndex].items.push(emptyItem());
  renderSections();
  refreshPreview();
}

function removeSection(sectionIndex) {
  state.sections.splice(sectionIndex, 1);
  renderSections();
  refreshPreview();
}

function removeItem(sectionIndex, itemIndex) {
  state.sections[sectionIndex].items.splice(itemIndex, 1);
  renderSections();
  refreshPreview();
}

function refreshAllergenColumns() {
  const allergens = getAllergens();
  state.sections.forEach(section => {
    section.items.forEach(item => {
      const next = {};
      allergens.forEach(a => next[a] = item.statuses?.[a] || "Clear");
      item.statuses = next;
    });
  });
  renderSections();
  refreshPreview();
  showToast("Allergen columns refreshed.");
}

function renderSections() {
  const allergens = getAllergens();
  const wrap = el("sectionsContainer");
  wrap.innerHTML = "";

  if (!state.sections.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = "No sections yet. Click Add Section, or import an Intake file.";
    wrap.appendChild(p);
    return;
  }

  state.sections.forEach((section, sectionIndex) => {
    const card = document.createElement("section");
    card.className = "section-card";

    const head = document.createElement("div");
    head.className = "section-head";

    const input = document.createElement("input");
    input.value = section.name;
    input.placeholder = "Section name";
    input.addEventListener("input", e => {
      section.name = e.target.value;
      refreshPreview();
    });

    const add = document.createElement("button");
    add.className = "mini";
    add.textContent = "Add Item";
    add.addEventListener("click", () => addItem(sectionIndex));

    const remove = document.createElement("button");
    remove.className = "danger";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeSection(sectionIndex));

    head.append(input, add, remove);

    const tableWrap = document.createElement("div");
    tableWrap.className = "table-wrap";
    const table = document.createElement("table");

    const thead = document.createElement("thead");
    const tr = document.createElement("tr");

    ["Item Name", "Description", ...allergens, ""].forEach(label => {
      const th = document.createElement("th");
      th.textContent = label;
      tr.appendChild(th);
    });

    thead.appendChild(tr);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    section.items.forEach((item, itemIndex) => {
      const row = document.createElement("tr");

      const nameTd = document.createElement("td");
      const nameInput = document.createElement("input");
      nameInput.value = item.name;
      nameInput.placeholder = "Menu item";
      nameInput.addEventListener("input", e => {
        item.name = e.target.value;
        refreshPreview();
      });
      nameTd.appendChild(nameInput);
      row.appendChild(nameTd);

      const descTd = document.createElement("td");
      const descInput = document.createElement("input");
      descInput.value = item.description || "";
      descInput.placeholder = "Optional description";
      descInput.addEventListener("input", e => {
        item.description = e.target.value;
        refreshPreview();
      });
      descTd.appendChild(descInput);
      row.appendChild(descTd);

      allergens.forEach(allergen => {
        const td = document.createElement("td");
        const select = document.createElement("select");
        STATUS_OPTIONS.forEach(status => {
          const option = document.createElement("option");
          option.value = status;
          option.textContent = status;
          select.appendChild(option);
        });
        select.value = item.statuses?.[allergen] || "Clear";
        select.addEventListener("change", e => {
          item.statuses[allergen] = e.target.value;
          refreshPreview();
        });
        td.appendChild(select);
        row.appendChild(td);
      });

      const actionTd = document.createElement("td");
      const del = document.createElement("button");
      del.className = "danger";
      del.textContent = "Delete";
      del.addEventListener("click", () => removeItem(sectionIndex, itemIndex));
      actionTd.appendChild(del);
      row.appendChild(actionTd);

      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    tableWrap.appendChild(table);
    card.append(head, tableWrap);
    wrap.appendChild(card);
  });
}

function buildData() {
  const allergens = getAllergens();
  const menuItems = [];

  state.sections.forEach(section => {
    section.items.forEach(item => {
      const name = item.name.trim();
      if (!name) return;

      const contains = [];
      const cross = [];

      allergens.forEach(allergen => {
        const status = item.statuses?.[allergen] || "Clear";
        if (status === "Contains") contains.push(allergen);
        if (status === "Cross Contamination") cross.push(allergen);
      });

      menuItems.push({
        category: section.name.trim() || "UNCATEGORIZED",
        name,
        description: item.description?.trim() || "",
        allergens: contains,
        crossContamination: cross
      });
    });
  });

  return {
    info: {
      name: el("restaurantName").value.trim() || "Restaurant Name",
      menuVersion: el("menuVersion").value.trim(),
      contactName: el("contactName").value.trim(),
      contactEmail: el("contactEmail").value.trim(),
      disclaimer: el("disclaimer").value.trim() || "Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible."
    },
    allergens,
    menuItems
  };
}

function getMenuDataJs(data) {
  return `const RESTAURANT_INFO = ${JSON.stringify(data.info, null, 2)};

const ALLERGENS = ${JSON.stringify(data.allergens, null, 2)};

const MENU_ITEMS = ${JSON.stringify(data.menuItems, null, 2)};`;
}

function getReadme(data) {
  return `# ${data.info.name} Allergen Guide

This is a GitHub-ready static allergen website generated by AllerGen Builder V3.

## Files

- index.html
- styles.css
- script.js
- menu-data.js

## Publishing

Upload these files to a GitHub repository and enable GitHub Pages.

## Important

The restaurant is responsible for verifying the accuracy of all allergen information before guests use this website.`;
}

function refreshPreview() {
  const data = buildData();
  const html = GUEST_INDEX_HTML
    .replace('<link rel="stylesheet" href="styles.css" />', `<style>${GUEST_STYLES_CSS}</style>`)
    .replace('<script src="menu-data.js"></script>\n  <script src="script.js"></script>', `<script>${getMenuDataJs(data)}</script>\n  <script>${GUEST_SCRIPT_JS}</script>`);
  el("previewFrame").srcdoc = html;
}

async function exportZip() {
  const data = buildData();

  if (!data.info.name || data.info.name === "Restaurant Name") {
    showToast("Add a restaurant name before exporting.");
    return;
  }

  if (!data.menuItems.length) {
    showToast("Add at least one menu item before exporting.");
    return;
  }

  if (typeof JSZip === "undefined") {
    showToast("Export requires internet to load JSZip.");
    return;
  }

  const zip = new JSZip();
  zip.file("index.html", GUEST_INDEX_HTML);
  zip.file("styles.css", GUEST_STYLES_CSS);
  zip.file("script.js", GUEST_SCRIPT_JS);
  zip.file("menu-data.js", getMenuDataJs(data));
  zip.file("README.md", getReadme(data));

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const slug = data.info.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "restaurant";
  a.href = url;
  a.download = `${slug}-allergen-guide.zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("Website ZIP exported.");
}

function importIntakeFile(file) {
  const reader = new FileReader();

  reader.onload = () => {
    try {
      const raw = JSON.parse(reader.result);
      const normalized = normalizeIntakeData(raw);
      applyImportedDataToEditableBuilder(normalized);
      renderSections();
      refreshPreview();
      showToast("Intake file imported. You can keep editing now.");
    } catch (error) {
      console.error(error);
      showToast("Could not import that file.");
    }
  };

  reader.readAsText(file);
}

function normalizeIntakeData(raw) {
  const data = raw.format === "allergen-intake-v1" ? raw : (raw.data ? raw.data : raw);
  const restaurant = data.restaurant || {};
  const allergens = Array.isArray(data.allergens) ? data.allergens : getAllergens();

  let menu = [];
  if (Array.isArray(data.menu)) {
    menu = data.menu.map(section => ({
      section: section.section || section.name || "New Section",
      items: (section.items || []).map(item => ({
        name: item.name || "",
        description: item.description || "",
        allergens: item.allergens || item.statuses || {}
      }))
    }));
  } else if (Array.isArray(data.sections)) {
    menu = data.sections.map(section => ({
      section: section.name || section.section || "New Section",
      items: (section.items || []).map(item => ({
        name: item.name || "",
        description: item.description || "",
        allergens: item.statuses || item.allergens || {}
      }))
    }));
  }

  return { restaurant, allergens, menu };
}

function applyImportedDataToEditableBuilder(data) {
  el("restaurantName").value = data.restaurant.name || "";
  el("menuVersion").value = data.restaurant.menuVersion || "";
  el("contactName").value = data.restaurant.contactName || "";
  el("contactEmail").value = data.restaurant.contactEmail || "";
  el("disclaimer").value = data.restaurant.disclaimer || "Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible.";
  el("allergensInput").value = data.allergens.join(", ");

  state.sections = data.menu.map(section => ({
    name: section.section || "New Section",
    items: (section.items || []).map(item => {
      const statuses = {};
      data.allergens.forEach(allergen => {
        statuses[allergen] = item.allergens?.[allergen] || "Clear";
      });
      return {
        name: item.name || "",
        description: item.description || "",
        statuses
      };
    })
  }));
}

function loadSample() {
  el("restaurantName").value = "Sample Restaurant";
  el("menuVersion").value = "Spring 2026";
  el("contactName").value = "";
  el("contactEmail").value = "";
  el("disclaimer").value = "Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible.";
  el("allergensInput").value = "Milk, Egg, Fish, Shellfish, Tree Nuts, Peanuts, Wheat/Gluten, Soy/Soybean, Sesame";

  const allergens = getAllergens();
  state.sections = [
    {
      name: "Appetizers",
      items: [
        {
          name: "Crispy Sample Bites",
          description: "Crunchy appetizer with a house sauce.",
          statuses: Object.fromEntries(allergens.map(a => [a, "Clear"]))
        }
      ]
    }
  ];

  state.sections[0].items[0].statuses["Egg"] = "Contains";
  state.sections[0].items[0].statuses["Wheat/Gluten"] = "Contains";
  state.sections[0].items[0].statuses["Soy/Soybean"] = "Cross Contamination";

  renderSections();
  refreshPreview();
  showToast("Sample loaded.");
}

["restaurantName", "menuVersion", "contactName", "contactEmail", "disclaimer", "allergensInput"].forEach(id => {
  el(id).addEventListener("input", refreshPreview);
});

el("addSectionBtn").addEventListener("click", () => addSection());
el("refreshAllergensBtn").addEventListener("click", refreshAllergenColumns);
el("previewBtn").addEventListener("click", refreshPreview);
el("exportBtn").addEventListener("click", exportZip);
el("loadSampleBtn").addEventListener("click", loadSample);
el("importInput").addEventListener("change", e => {
  if (e.target.files?.[0]) importIntakeFile(e.target.files[0]);
  e.target.value = "";
});

state.sections = [];
renderSections();
refreshPreview();
