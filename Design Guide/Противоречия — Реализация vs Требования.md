# Противоречия между реализацией и требованиями TopHaus

**Дата анализа:** 25 марта 2026
**Файл реализации:** `tophaus-platform.jsx`
**Реализовано экранов:** 5 из 27

---

## Сводка реализованных экранов

| Компонент | Соответствует экрану | Статус |
|---|---|---|
| `DashboardPage` | Screen 15 — Dashboard (Landlord) | Частично реализован |
| `RequestsPage` | Screen 17 — Tenant Pipeline | Частично реализован |
| `ProfilePage` | Screen 07 — Rental Passport | Частично реализован |
| `BrowsePage` | Screen 09 — Search & Listings | Частично реализован |
| `ApplicationsPage` | Screen 11 — My Applications | Частично реализован |

---

## Screen 15 — Dashboard (Landlord) → `DashboardPage`

### Реализовано
- 3 стат-карточки (Earnings YTD, Trust Rating, Managed Assets)
- Таблица листингов с фото, адресом, ценой, статусом, именем арендатора

### Отсутствует по design guide
- Приветствие "Good morning, [First Name]"
- Алерт о статусе верификации объекта ("Your property at [address] is pending verification")
- **Summary Stats Bar**: Active listings / Open applications (с badge "new") / Active leases / Monthly revenue
  _(текущие карточки показывают не то: Earnings/Trust/Assets — не предусмотрены дизайн-гайдом)_
- **Active Leases Block**: карточки по аренде — tenant first name + last initial, ежемесячная сумма, дата окончания + countdown, статус платежа (Up to date ✓ / Overdue ⚠), кнопка "View lease", "View all leases" link
- **Applications Block**: до 3 листингов с ожидающими заявками, превью score топ-аппликанта, CTA "Review applications", "View all" link
- В таблице листингов отсутствуют колонки: Views this week / Days listed; кнопки быстрых действий "Edit" и "Pause" per row; кнопка "Create new listing"
- **Activity Feed**: список последних событий (new application, tenant signed lease, état des lieux, message, insurance issued, fee charged) + "View all" link
- **Quick Actions Bar**: Create listing / Review applications / Start état des lieux / Download invoices
- Уведомительный колокольчик с unread count в сайдбаре

---

## Screen 17 — Tenant Pipeline → `RequestsPage`

### Реализовано
- Карточки аппликантов с именем, должностью, скором
- Секция "Applying For" с листингом
- История аренды по городам
- Insurance tier, risk assessment
- Кнопки Accept / Decline / More Info

### Отсутствует по design guide
- **Page Header**: адрес листинга + thumbnail, цена, days listed, views, всего аппликантов, статус листинга (Active/Paused)
- **Filter Bar**: табы статусов (All / New / Shortlisted / Invited to visit / Offer sent / Rejected) + Sort dropdown (Newest / Highest score / Lowest score / Income)
- В скор-блоке: confidence level (Low/Medium/High с tooltip), verified months, флаги стран-истории, "View full Passport" button
- Флаг национальности аппликанта
- Income band как диапазон (€4,000–€5,000/month) — точная сумма не показывается
- Preview первых 80 символов cover message
- **Status dropdown** per applicant (New → Shortlisted → Invited to visit → Rejected) — вместо бинарного Accept/Decline
- Кнопка "Send message"
- Кнопка **"Offer lease"** (отдельно от Accept, активна только для одного аппликанта; disabled если оффер уже отправлен)
- **Offer Sent State**: баннер "You've sent a lease offer to [Name]. Offer expires in 7 days." + countdown + "Withdraw offer" с confirmation диалогом; остальные аппликанты показываются ниже с пояснением
- **Comparison View**: чекбоксы на до 3 карточках, side-by-side панель сравнения score / income band / rent-to-income / history length, "Select" button per column
- **Empty State**: "No applications yet" + "Share your listing link" + copy button + "Boost listing visibility" (greyed out placeholder)

---

## Screen 07 — Rental Passport → `ProfilePage`

### Реализовано
- 3 карточки верификации (Financial, History, Insurance)
- ScoreRing с прогресс-барами (шкала 0–100)
- Таблица документов + Upload кнопка
- Страховой статус
- Passport Status summary

### Отсутствует по design guide
- Скор на правильной шкале **300–850** (сейчас используется 0–100)
- **Page Header**: title "Your Rental Passport", subtitle "A verified record of your rental history — portable across the EU.", last updated timestamp, кнопка **"Share my Passport"** → генерирует shareable link или PDF
- Confidence level: Low / Medium / High с tooltip ("Higher confidence after 24+ months of data")
- Score tier label: Excellent / Good / Fair / Building
- **Expandable score breakdown** (5 компонентов): Payment consistency / Tenancy duration / Payment-to-income ratio / Deposit claim history / Employment stability
- **Tab структура**: Bank-Verified History / Document-Verified History / History Timeline
- **Tab 1 — Bank-Verified History**: список подключённых банков (лого, название, страна, last 4 digits, статус); "Connect another bank" → Bank Connection flow; "Disconnect" per bank с предупреждением; таблица верифицированных платежей (Month / Amount / Recipient anonymised / Status On time / Late / Missed); consecutive streak highlight "36 months uninterrupted"; note "Retrieved via PSD2 Open Banking. Your bank credentials are never stored."
- **Tab 2 — Document-Verified History**: документы с country, period covered, verification status (Verified ✓ / Pending / Rejected), upload date; "Upload document" с file picker + country selector + document type dropdown
- **Tab 3 — History Timeline**: визуальная timeline аренды (city level, duration, monthly rent band, source bank/document); gaps highlighted; флаги стран
- **Shareable Passport Card**: preview что видит landlord, share link + copy-to-clipboard + expiry (7 days / 30 days / permanent), PDF export
- **Data & Privacy раздел**: "What data is stored?" expandable, "Revoke bank access" list per bank, "Delete my Passport data" → GDPR Data Centre

---

## Screen 09 — Search & Listings → `BrowsePage`

### Реализовано
- Search input + dropdown фильтры цены и комнат (top bar)
- Grid из карточек с фото, адресом, specs, ценой, info лендлорда, "Apply Now" button
- Featured badge

### Отсутствует по design guide
- **Layout**: filters sidebar (left, collapsible) + results (right) — сейчас filters в одну строку сверху
- Dual-handle **price range slider** (€500–€5,000+) с min/max inputs — сейчас dropdown
- Property type **checkboxes** (Studio / 1-bed / 2-bed / 3-bed / 4-bed+ / House / Room)
- **Available from** date picker
- **Secondary expandable filters**: Furnished/Unfurnished/Either, Energy class checkboxes A–I, Zero Deposit toggle, Surface area min m², Floor selector, Pets allowed toggle, Parking included toggle
- **Sort dropdown**: Newest first / Price low–high / Price high–low / Best Passport match
- **Results header**: "X listings found in [Location]"
- **View toggle**: Grid / List / Map (с split view)
- **Active filter chips** (each dismissible)
- Badges на карточках: "Zero Deposit" / "New" (listed < 48h) / "Verified Landlord"
- **Market comparison badge**: "12% below median" / "At median" / "8% above median" (colour-coded)
- **Energy class** в specs
- **Favourite icon** (heart, per listing)
- "Near me" geolocation button
- **Map View**: pins на уровне commune/street, pin colour по median (green/grey/amber), click → popover с Apply
- **Empty State**: "No listings match your filters" + suggestions + "Save this search" CTA

---

## Screen 11 — My Applications → `ApplicationsPage`

### Реализовано
- Карточки с thumbnail, адресом, датой заявки, status badge
- Info лендлорда, дата просмотра (viewing appointment)
- Negotiation раздел с offer/counter-offer и bid input

### Отсутствует по design guide
- **Filter tabs**: All / Pending / Shortlisted / Rejected / Withdrawn
- Правильные **status labels**: "Awaiting landlord response" / "Landlord has shortlisted you" / "You've been accepted" / "Not selected" / "You withdrew this application"
- Monthly rent явно на карточке
- "View listing" link
- **"Message landlord"** button (active for Pending и Shortlisted)
- **"Withdraw"** button (active for Pending и Shortlisted)
- Если Accepted: **"View lease offer"** CTA (primary, highlighted)
- **Accepted Application — Lease Offer Banner**: prominent баннер над списком когда lease offer pending — property address + landlord name + "Review and sign your lease" button + expiry countdown
- **Empty State**: "You haven't applied to any listings yet" + "Browse listings" CTA
- **Примечание**: Negotiation (bid input, counter-offers) — не предусмотрен дизайн-гайдом для этого экрана; офферный процесс по дизайн-гайду происходит через Lease Constructor (Screen 19)

---

## Элементы, общие для всех экранов

### Отсутствует
- Уведомительный колокольчик (notification bell) с unread count в `Sidebar`
- Bottom navigation bar для мобильного view (сейчас только sidebar)
- Адаптивность (responsive) — практически отсутствует

---

## Нет структурных противоречий между экранами

Логика flow последовательна:
`BrowsePage` → `ApplicationsPage` → `RequestsPage` (у лендлорда) → `DashboardPage`

Данные между экранами согласованы (те же имена, адреса, цены).

**Единственная нестыковка реализации с архитектурой:** negotiation в `ApplicationsPage` реализован как чат-пузырьки с bid-input, тогда как по дизайн-гайду весь офферный процесс должен происходить через **Lease Constructor (Screen 19)**, который ещё не построен.

---

## Приоритеты реализации

### Приоритет 1 — Критичные структурные элементы

**ApplicationsPage:**
1. Filter tabs (All / Pending / Shortlisted / Rejected / Withdrawn)
2. Правильные status labels
3. "Message landlord" + "Withdraw" кнопки per card
4. Lease Offer Banner (при статусе Accepted)
5. Empty State

**RequestsPage:**
6. Page Header с данными листинга
7. Filter Bar (status tabs + sort dropdown)
8. Status dropdown per card вместо бинарного Accept/Decline
9. "Send message" + "Offer lease" кнопки
10. Offer Sent State (баннер + countdown + withdraw с confirmation)

### Приоритет 2 — Важные элементы данных

**DashboardPage:** правильные stat cards, Active Leases Block, Applications Block, Activity Feed, Quick Actions Bar, Edit/Pause actions в таблице

**ProfilePage:** шкала 300–850, Share button, confidence + tier labels, expandable breakdown, tab структура (3 таба с bank history / document history / timeline), Shareable Card, Data & Privacy

### Приоритет 3 — Фильтры и Browse

**BrowsePage:** sidebar layout, price slider, property type checkboxes, secondary filters, sort, view toggle, filter chips, missing badges, market comparison, energy class, favourites, empty state

### Приоритет 4 — Расширенный функционал

RequestsPage Comparison View, Map View, Notification bell, mobile navigation
