<script setup lang="ts">
import { computed, ref } from 'vue';
import { useData } from 'vitepress';

interface TabDef {
  id: string;
  label: string;
  caption: string;
  urlLabel: string;
  lightSrc: string;
  darkSrc: string;
  mobile?: boolean;
}

const props = defineProps<{
  locale?: 'en' | 'zh';
}>();

const { isDark } = useData();
const activeId = ref('discover');

const tabs = computed<TabDef[]>(() => {
  if (props.locale === 'zh') {
    return [
      {
        id: 'discover',
        label: '发现流（推荐）',
        caption: '白盒品味交集直接标注「共同 3 部 · 2 部同为「夯」」，从同好反向发现跨媒介好作品；右侧「按作品找同好」，NSFW 封面默认模糊且不经服务端代理缓存。',
        urlLabel: 'touched.page/?tab=recommended',
        lightSrc: '/screenshots/discover-light.png',
        darkSrc: '/screenshots/discover-dark.png',
      },
      {
        id: 'library',
        label: '个人媒体库',
        caption: '游戏、动画、书页与唱片归于同一个工作台：左侧五档分类树与主题清单，右侧主阅读舞台保留毛玻璃背景、摘录金句、自定义标签与关联随笔。',
        urlLabel: 'touched.page/@lin?tab=library',
        lightSrc: '/screenshots/library-light.png',
        darkSrc: '/screenshots/library-dark.png',
      },
      {
        id: 'tiermaker',
        label: '五档排榜',
        caption: '用主观五档（夯 · 顶级 · 人上人 · NPC · 拉完了）替代伪客观均分，支持全局排榜与单主题排榜，一键导出海报分享。',
        urlLabel: 'touched.page/@lin?tab=library&view=tiermaker',
        lightSrc: '/screenshots/tiermaker-light.png',
        darkSrc: '/screenshots/tiermaker-dark.png',
      },
      {
        id: 'mobile',
        label: '移动端与筛选',
        caption: '无外框细线列表配合单行等高工具栏与毛玻璃筛选弹层，按主题、档位、媒介与标签瞬时收窄，底部悬浮液态玻璃导航。',
        urlLabel: 'touched.page/@lin?tab=library (Mobile)',
        lightSrc: '/screenshots/mobile-feed-light.png',
        darkSrc: '/screenshots/mobile-feed-dark.png',
        mobile: true,
      },
      {
        id: 'node',
        label: '自建节点（touched-node）',
        caption: '单容器 Docker + 嵌入式 PGlite 独立运行，数据与密钥完全握在自己手里；随时可双向桥接免费云端账号，并开启独立节点直连。',
        urlLabel: 'library.lin.example/cloud',
        lightSrc: '/screenshots/node-cloud-light.png',
        darkSrc: '/screenshots/node-cloud-dark.png',
      },
    ];
  }
  return [
    {
      id: 'discover',
      label: 'Discover (For You)',
      caption: 'White-box taste overlap explains every card ("3 shared · 2 both rated top tier") instead of opaque engagement scoring. Right rail surfaces people via works; NSFW covers blur locally without server image proxying.',
      urlLabel: 'touched.page/?tab=recommended',
      lightSrc: '/screenshots/discover-light.png',
      darkSrc: '/screenshots/discover-dark.png',
    },
    {
      id: 'library',
      label: 'Personal Library',
      caption: 'Games, film, anime, books, and albums live in one calm workbench: 5-tier tree and custom theme lists on the left; frosted artwork hero, pull-quote, tags, and linked essays on the right.',
      urlLabel: 'touched.page/@lin?tab=library',
      lightSrc: '/screenshots/library-light.png',
      darkSrc: '/screenshots/library-dark.png',
    },
    {
      id: 'tiermaker',
      label: 'TierMaker Board',
      caption: 'Subjective 5-tier personal ranking replaces misleading 0–10 global averages. Rank globally or inside any custom theme list, then export a crisp poster.',
      urlLabel: 'touched.page/@lin?tab=library&view=tiermaker',
      lightSrc: '/screenshots/tiermaker-light.png',
      darkSrc: '/screenshots/tiermaker-dark.png',
    },
    {
      id: 'mobile',
      label: 'Mobile & Glass Filter',
      caption: 'Borderless editorial list paired with a symmetric 36px toolbar and glass filter popover across themes, tiers, media types, and tags.',
      urlLabel: 'touched.page/@lin?tab=library (Mobile)',
      lightSrc: '/screenshots/mobile-feed-light.png',
      darkSrc: '/screenshots/mobile-feed-dark.png',
      mobile: true,
    },
    {
      id: 'node',
      label: 'Self-Hosted (touched-node)',
      caption: 'Single-container Docker with embedded PGlite. Run offline forever, or bridge a free cloud account for WorkDB sync, cross-medium discovery, and opt-in Direct Node Pull.',
      urlLabel: 'library.lin.example/cloud',
      lightSrc: '/screenshots/node-cloud-light.png',
      darkSrc: '/screenshots/node-cloud-dark.png',
    },
  ];
});

const activeTab = computed(() => tabs.value.find(t => t.id === activeId.value) ?? tabs.value[0]);
const themeNote = computed(() =>
  props.locale === 'zh'
    ? (isDark.value ? '当前展示深色主题截图 · 点击右上角切换浅色预览' : '当前展示浅色主题截图 · 点击右上角切换深色预览')
    : (isDark.value ? 'Showing Dark mode screenshot · Toggle theme in top bar to preview Light' : 'Showing Light mode screenshot · Toggle theme in top bar to preview Dark'),
);
</script>

<template>
  <div class="tp-showcase">
    <div class="tp-showcase-tabs" role="tablist" :aria-label="locale === 'zh' ? '产品界面预览' : 'Product interface preview'">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        role="tab"
        class="tp-showcase-tab"
        :class="{ 'is-active': tab.id === activeId }"
        :aria-selected="tab.id === activeId"
        @click="activeId = tab.id"
      >
        <svg v-if="tab.id === 'discover'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
        <svg v-else-if="tab.id === 'library'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/></svg>
        <svg v-else-if="tab.id === 'tiermaker'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
        <svg v-else-if="tab.id === 'mobile'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
        <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><line x1="6" y1="7" x2="6.01" y2="7"/><line x1="6" y1="17" x2="6.01" y2="17"/></svg>
        <span>{{ tab.label }}</span>
      </button>
    </div>

    <div class="tp-showcase-stage" :class="{ 'is-mobile': activeTab.mobile }">
      <div class="tp-showcase-frame" :class="{ 'is-mobile-frame': activeTab.mobile }">
        <div class="tp-showcase-chrome" aria-hidden="true">
          <div class="tp-chrome-dots">
            <span></span><span></span><span></span>
          </div>
          <div class="tp-chrome-url">{{ activeTab.urlLabel }}</div>
          <div class="tp-chrome-spacer"></div>
        </div>
        <img
          :src="activeTab.lightSrc"
          :alt="activeTab.label"
          class="tp-showcase-img tp-only-light"
          loading="eager"
          decoding="async"
        />
        <img
          :src="activeTab.darkSrc"
          :alt="activeTab.label"
          class="tp-showcase-img tp-only-dark"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>

    <div class="tp-showcase-meta">
      <p class="tp-showcase-caption">{{ activeTab.caption }}</p>
      <span class="tp-showcase-theme-hint">{{ themeNote }}</span>
    </div>
  </div>
</template>

<style scoped>
.tp-showcase {
  margin-top: 8px;
}

.tp-showcase-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.tp-showcase-tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 15px;
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 550;
  color: var(--vp-c-text-2);
  background: var(--tp-doc-pill-bg);
  border: 1px solid var(--tp-doc-card-border);
  cursor: pointer;
  transition: all 0.16s ease;
  white-space: nowrap;
}

.tp-showcase-tab:hover {
  color: var(--vp-c-text-1);
  border-color: var(--tp-doc-card-border-hover);
}

.tp-showcase-tab.is-active {
  background: var(--tp-doc-pill-active-bg);
  color: var(--tp-doc-pill-active-ink);
  border-color: transparent;
  box-shadow: 0 8px 20px -6px rgba(59, 130, 246, 0.55);
}

.tp-showcase-stage {
  display: flex;
  justify-content: center;
}

.tp-showcase-frame {
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--tp-doc-frame-bezel);
  background: var(--vp-c-bg-soft);
  box-shadow: var(--tp-doc-shadow);
}

.tp-showcase-frame.is-mobile-frame {
  max-width: 390px;
  border-radius: 26px;
}

.tp-showcase-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 34px;
  padding: 0 14px;
  background: var(--tp-doc-frame-bar);
  border-bottom: 1px solid var(--vp-c-divider);
}

.tp-chrome-dots {
  display: flex;
  gap: 6px;
}

.tp-chrome-dots span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--vp-c-text-3);
  opacity: 0.35;
}

.tp-chrome-url {
  font-family: var(--vp-font-family-mono);
  font-size: 0.74rem;
  color: var(--vp-c-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 72%;
}

.tp-chrome-spacer {
  width: 39px;
}

.tp-showcase-img {
  display: block;
  width: 100%;
  height: auto;
}

.tp-only-dark {
  display: none;
}

:global(.dark) .tp-only-light {
  display: none;
}

:global(.dark) .tp-only-dark {
  display: block;
}

.tp-showcase-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px 20px;
  margin-top: 14px;
}

.tp-showcase-caption {
  margin: 0 !important;
  font-size: 0.92rem;
  line-height: 1.62;
  color: var(--vp-c-text-2);
  max-width: 760px;
}

.tp-showcase-theme-hint {
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
  white-space: nowrap;
}

@media (max-width: 640px) {
  .tp-showcase-theme-hint {
    white-space: normal;
  }
}
</style>
