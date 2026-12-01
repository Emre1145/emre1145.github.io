# Personal Media Library & TierMaker

Every user space (`/@handle`) is organized into three calm tabs: **`Me` (`我`)**, **`Posts` (`随笔`)**, and **`Library` (`库`)**. The Library is built to feel like a fast desktop media workbench (Playnite / Emby) on wide screens and a clean borderless reading list on mobile.

---

## 1. The Four-Layer Organization Model

Instead of forcing every medium into rigid movie-tracker buckets (`watching / dropped`), `touched.page` separates organization into four clean, orthogonal layers:

| Layer | Cardinality | Purpose |
| --- | --- | --- |
| **7 System Lists** | Mutually exclusive (pick 1) | `Ready` (`收藏`), **5 Subjective Tiers** (`5`–`1`), and `Archive` (`归档`, strictly private) |
| **Custom Theme Lists** | Multi-select (up to 50) | Curated lenses such as *"Rainy Day Works"* or *"Best Narrative RPGs"*, with optional per-theme `contextNote` and independent `1`–`5` `topicScore` |
| **Tags / POV** | Multi-select (up to 50/work) | Lightweight cross-medium labels (`#narrative`, `#rain`, `#roguelike`) |
| **Free-Form Status** | Plain string (`<= 120` chars) | Honest progress in your own words: *"Second playthrough"*, *"Episode 14"*, *"Nightstand book"* |

### Subjective 5-Tier Scale (Customizable in `/settings`)

By default, tiers avoid pseudo-objective "9.4/10" critic precision and use honest personal tiers:

- **English / Japanese / Korean**: `S` (5) · `A` (4) · `B` (3) · `C` (2) · `D` (1)
- **Simplified Chinese**: `夯` (5) · `顶级` (4) · `人上人` (3) · `NPC` (2) · `拉完了` (1)
- **Traditional Chinese**: `夯` (5) · `頂級` (4) · `人上人` (3) · `NPC` (2) · `拉完了` (1)

You can rename all five labels globally in `/settings`, or set bespoke labels per custom Theme List.

---

## 2. Reviews (`评价`) vs. Posts (`随笔`)

Every piece of writing on `touched.page` belongs to one of **two** first-class concepts:

1. **Reviews (`1 user × 1 work = 1 record`)**:
   - Lives directly on your work record (`rating`, `systemList`, `statusText`, `summaryNote`, `visibility`).
   - Supports up to `2,000` visual-width units (`1,000` CJK characters or `2,000` ASCII characters).
   - **Smart Pull-Quote Split**: Put a punchy opening sentence on line 1 (under `100` CJK chars) and additional thoughts on line 2+. The library stage and discovery feed render line 1 as a serif pull-quote with clean expand/collapse for longer notes.
   - **Non-commentable**: Reviews cannot receive replies (`403`), keeping personal grading free from score-policing.
2. **Posts (`随笔`)**:
   - Titled long-form Markdown essays (`<= 50,000` chars) written in the dedicated editor (`/@handle/blog/new`), with automatic Table of Contents and reading-time estimates.
   - Link **0 to N works** across any medium—linked posts automatically surface inside your Library workbench under each referenced work and on the global `/works/:id` page.
   - Comments remain open by default (toggleable per post), and outbound RSS (`/@handle/rss.xml?scope=all|posts|reviews`) lets any RSS reader follow your writing.

---

## 3. Desktop Workbench vs. Mobile Experience

### Desktop (`> 768px`)
- **Left Tree**: Switch between **By Rating**, **By Theme** (supports multi-theme intersections), and **By Time**. The compact glass Filter Popover combines single-select theme scope, tier, media category, and tag filters in one place.
- **Right Reading Stage**: Frosted artwork hero banner, pure 2:3 poster, quick link to the multi-source Work page and dedicated Work Editor (`/@handle/works/:id/edit`), pull-quote, theme badges, tags, and related essays.
- **Visitor Mode**: When viewing someone else's library, a **Resonance Filter** lets you slice instantly between **All**, **Shared Taste** (works you both rated), and **Unseen Gems** (their top works you haven't tried yet)—with 1-click AJAX **Collect to My Library**.

### Mobile (`<= 768px`)
- Borderless hairline-divided rows with full untruncated titles on line 1 and compact `[Tier] Status · Date` metadata on line 2.
- Symmetric 1-row `36px` toolbar pairing instant search, the unified glass Filter Popover, quick add (`+`), and overflow actions (`⋯`).

---

## 4. TierMaker Board & Poster Studio

Click **Rank (`排榜`)** from your desktop Library header to open the interactive 5-tier poster board (`/@handle?tab=library&view=tiermaker`):

- Drag posters smoothly between tiers `5`–`1` and the **Unrated · To Rank** pool (`ready`), or reorder inside a tier.
- Switch the top scope dropdown between **Global Rankings** and any **Custom Theme List**—ranking inside a theme updates per-theme `topicScore` without altering your global rating.
- Zoom poster height dynamically, copy a Markdown summary, or open **Poster Studio (`/@handle/poster`)** to export high-DPI PNG tier charts (with automatic NSFW cover blur/exclusion protection).

---

## 5. Multilingual Titles & Multi-Source Linking

A single work often lives under different titles across platforms (`极乐迪斯科`, `Disco Elysium`; `葬送的芙莉莲`, `葬送のフリーレン`, `Frieren`). `touched.page` automatically classifies and accumulates aliases per locale across extension captures, multi-source links, and Work Editor updates (`/@handle/works/:id/edit` -> **Media & Sources** tab). Searching in English, Chinese, Japanese, or Korean finds the exact same canonical work.
