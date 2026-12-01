<script setup lang="ts">
const props = defineProps<{
  locale?: 'en' | 'zh';
}>();
const isZh = props.locale === 'zh';
</script>

<template>
  <div class="tp-bipartite-wrap">
    <svg
      viewBox="0 0 960 320"
      class="tp-bipartite-svg"
      role="img"
      :aria-label="isZh ? '人 ⇄ 作品 跨媒介二分图示意' : 'People <-> Works cross-medium bipartite exchange diagram'"
    >
      <defs>
        <linearGradient id="tpBlueEdge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.75" />
          <stop offset="100%" stop-color="#60A5FA" stop-opacity="0.75" />
        </linearGradient>
        <linearGradient id="tpRoseEdge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#E11D48" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#3B82F6" stop-opacity="0.75" />
        </linearGradient>
      </defs>

      <!-- Left column label: Works -->
      <text x="150" y="34" text-anchor="middle" class="tp-svg-col-label">
        {{ isZh ? '跨媒介作品（共同锚点）' : 'WORKS ACROSS MEDIA' }}
      </text>

      <!-- Center column label: Exchange -->
      <text x="485" y="34" text-anchor="middle" class="tp-svg-col-label accent">
        {{ isZh ? '品味交集 · 双向发现' : 'TASTE OVERLAP · MUTUAL CURRENCY' }}
      </text>

      <!-- Right column label: People -->
      <text x="815" y="34" text-anchor="middle" class="tp-svg-col-label">
        {{ isZh ? '独立节点与同好' : 'KINDRED PEOPLE & NODES' }}
      </text>

      <!-- Connecting curves -->
      <path d="M 284 92 C 398 92, 438 112, 692 112" class="tp-edge primary" />
      <path d="M 284 92 C 414 92, 438 212, 692 212" class="tp-edge" />
      <path d="M 284 156 C 406 156, 444 112, 692 112" class="tp-edge primary" />
      <path d="M 284 220 C 406 220, 444 112, 692 112" class="tp-edge subtle" />
      <path d="M 284 220 C 406 220, 444 212, 692 212" class="tp-edge primary" />
      <path d="M 284 284 C 424 284, 464 212, 692 212" class="tp-edge discovery" stroke-dasharray="6 5" />

      <!-- Center callout pill -->
      <rect x="374" y="132" width="222" height="58" rx="14" class="tp-center-pill" />
      <text x="485" y="157" text-anchor="middle" class="tp-center-title">
        {{ isZh ? '共同 3 部 · 2 部同为「夯」' : '3 Shared · 2 Both Top Tier' }}
      </text>
      <text x="485" y="177" text-anchor="middle" class="tp-center-sub">
        {{ isZh ? '由作品发现人 → 由人发现跨媒介作品' : 'Works reveal people -> People reveal new media' }}
      </text>

      <!-- Work Nodes (Left) -->
      <g transform="translate(18, 66)">
        <rect width="266" height="50" rx="12" class="tp-node-box" />
        <rect x="12" y="15" width="48" height="20" rx="6" class="tp-tag game" />
        <text x="36" y="29" text-anchor="middle" class="tp-tag-text">{{ isZh ? '游戏' : 'GAME' }}</text>
        <text x="72" y="30" class="tp-node-title">{{ isZh ? '极乐迪斯科' : 'Disco Elysium' }}</text>
      </g>

      <g transform="translate(18, 130)">
        <rect width="266" height="50" rx="12" class="tp-node-box" />
        <rect x="12" y="15" width="48" height="20" rx="6" class="tp-tag screen" />
        <text x="36" y="29" text-anchor="middle" class="tp-tag-text">{{ isZh ? '动画' : 'ANIME' }}</text>
        <text x="72" y="30" class="tp-node-title">{{ isZh ? '葬送的芙莉莲' : 'Frieren' }}</text>
      </g>

      <g transform="translate(18, 194)">
        <rect width="266" height="50" rx="12" class="tp-node-box" />
        <rect x="12" y="15" width="48" height="20" rx="6" class="tp-tag book" />
        <text x="36" y="29" text-anchor="middle" class="tp-tag-text">{{ isZh ? '书籍' : 'BOOK' }}</text>
        <text x="72" y="30" class="tp-node-title">{{ isZh ? '看不见的城市' : 'Invisible Cities' }}</text>
      </g>

      <g transform="translate(18, 258)">
        <rect width="266" height="50" rx="12" class="tp-node-box discovery" />
        <rect x="12" y="15" width="48" height="20" rx="6" class="tp-tag audio" />
        <text x="36" y="29" text-anchor="middle" class="tp-tag-text">{{ isZh ? '唱片' : 'AUDIO' }}</text>
        <text x="72" y="30" class="tp-node-title">{{ isZh ? 'Modal Soul（跨媒介发现）' : 'Modal Soul (Discovered)' }}</text>
      </g>

      <!-- People Nodes (Right) -->
      <g transform="translate(692, 74)">
        <rect width="250" height="76" rx="14" class="tp-node-box person" />
        <circle cx="34" cy="38" r="16" class="tp-avatar blue" />
        <text x="34" y="43" text-anchor="middle" class="tp-avatar-txt">{{ isZh ? '秋' : 'A' }}</text>
        <text x="62" y="33" class="tp-node-title">{{ isZh ? '@aki · 秋分' : '@aki · Touched Cloud' }}</text>
        <text x="62" y="53" class="tp-node-sub">{{ isZh ? '托管于 touched.page' : 'Reviews + essays on Cloud' }}</text>
      </g>

      <g transform="translate(692, 174)">
        <rect width="250" height="76" rx="14" class="tp-node-box person" />
        <circle cx="34" cy="38" r="16" class="tp-avatar emerald" />
        <text x="34" y="43" text-anchor="middle" class="tp-avatar-txt">{{ isZh ? '潮' : 'M' }}</text>
        <text x="62" y="33" class="tp-node-title">{{ isZh ? '@mori · 独立节点' : '@mori · Self-Hosted Node' }}</text>
        <text x="62" y="53" class="tp-node-sub">{{ isZh ? '直连 mori.example/touched.json' : 'Direct CORS touched.json pull' }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.tp-bipartite-wrap {
  background: var(--tp-doc-card-bg);
  border: 1px solid var(--tp-doc-card-border);
  border-radius: 18px;
  padding: 18px 16px;
  box-shadow: var(--tp-doc-shadow);
  overflow-x: auto;
}

.tp-bipartite-svg {
  width: 100%;
  min-width: 640px;
  height: auto;
  display: block;
}

.tp-svg-col-label {
  fill: var(--vp-c-text-3);
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.06em;
}

.tp-svg-col-label.accent {
  fill: var(--vp-c-brand-1);
}

.tp-edge {
  fill: none;
  stroke: var(--vp-c-text-3);
  stroke-opacity: 0.28;
  stroke-width: 1.75;
}

.tp-edge.primary {
  stroke: url(#tpBlueEdge);
  stroke-opacity: 0.85;
  stroke-width: 2.2;
}

.tp-edge.discovery {
  stroke: url(#tpRoseEdge);
  stroke-opacity: 0.9;
  stroke-width: 2.2;
}

.tp-node-box {
  fill: var(--vp-c-bg-soft);
  stroke: var(--tp-doc-card-border);
  stroke-width: 1.2;
}

.tp-node-box.discovery {
  stroke: var(--vp-c-brand-1);
  stroke-opacity: 0.65;
}

.tp-center-pill {
  fill: var(--vp-c-bg-soft);
  stroke: var(--vp-c-brand-1);
  stroke-opacity: 0.45;
  stroke-width: 1.3;
}

.tp-center-title {
  fill: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 700;
}

.tp-center-sub {
  fill: var(--vp-c-text-2);
  font-size: 11px;
}

.tp-node-title {
  fill: var(--vp-c-text-1);
  font-size: 13.5px;
  font-weight: 600;
}

.tp-node-sub {
  fill: var(--vp-c-text-2);
  font-size: 11.5px;
}

.tp-tag {
  fill: var(--vp-c-brand-soft);
}
.tp-tag.game { fill: rgba(59, 130, 246, 0.16); }
.tp-tag.screen { fill: rgba(217, 119, 6, 0.16); }
.tp-tag.book { fill: rgba(5, 150, 105, 0.16); }
.tp-tag.audio { fill: rgba(225, 29, 72, 0.16); }

.tp-tag-text {
  fill: var(--vp-c-text-1);
  font-size: 10.5px;
  font-weight: 650;
}

.tp-avatar.blue { fill: #3B82F6; }
.tp-avatar.emerald { fill: #059669; }
.tp-avatar-txt {
  fill: #FFFFFF;
  font-size: 13px;
  font-weight: 700;
}
</style>
