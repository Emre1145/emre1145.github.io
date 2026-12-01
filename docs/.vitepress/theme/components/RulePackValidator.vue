<script setup lang="ts">
import { computed, ref } from 'vue';
import { testUrlAgainstRules, validateRulePack } from '../utils/rule-validator';
import { RULE_PRESETS } from '../utils/presets';

const props = defineProps<{
  locale?: 'en' | 'zh';
}>();

const isZh = computed(() => props.locale === 'zh');
const activePreset = ref<'multisite' | 'indiebook' | 'unsafe'>('multisite');
const ruleInput = ref(RULE_PRESETS.multisite.json);
const sampleUrl = ref(RULE_PRESETS.multisite.sampleUrl);
const copiedPr = ref(false);

const validation = computed(() => validateRulePack(ruleInput.value, isZh.value ? 'zh' : 'en'));
const matchResult = computed(() => testUrlAgainstRules(sampleUrl.value, validation.value.rules, isZh.value ? 'zh' : 'en'));

const prSnippet = computed(() => {
  const meta = validation.value.packMeta;
  const rules = validation.value.rules;
  const sites = [...new Set(rules.map(r => r.name))];
  const categories = [...new Set(rules.map(r => r.category))];
  const author = meta?.author || 'your-github-handle';
  const id = meta?.id || 'my-community-pack';
  return JSON.stringify(
    {
      id,
      name: meta?.name || 'My Site Rules',
      description: meta?.description || 'Declarative capture rules for touched.page.',
      author,
      repository: `https://github.com/${author}/${id}`,
      packUrl: `https://raw.githubusercontent.com/${author}/${id}/main/rules.json`,
      sites: sites.length ? sites : ['Example Site'],
      categories: categories.length ? categories : ['book'],
      tags: ['community'],
      license: 'MIT',
      version: meta?.version || '1.0.0',
    },
    null,
    2,
  );
});

function selectPreset(key: 'multisite' | 'indiebook' | 'unsafe') {
  activePreset.value = key;
  ruleInput.value = RULE_PRESETS[key].json;
  sampleUrl.value = RULE_PRESETS[key].sampleUrl;
  copiedPr.value = false;
}

async function copyPrSnippet() {
  try {
    await navigator.clipboard.writeText(prSnippet.value);
    copiedPr.value = true;
    setTimeout(() => { copiedPr.value = false; }, 1800);
  } catch (err) {
    copiedPr.value = Boolean(err && false);
  }
}
</script>

<template>
  <div class="tp-tool-shell" data-rulepack-validator>
    <div class="tp-tool-head">
      <div class="tp-tool-presets" role="group" :aria-label="isZh ? '规则包预设' : 'Rule pack presets'">
        <button type="button" class="tp-tool-pill" :class="{ 'is-active': activePreset === 'multisite' }" data-rule-preset="multisite" @click="selectPreset('multisite')">
          {{ isZh ? 'Steam + Bangumi 多站点包' : 'Steam + Bangumi Pack' }}
        </button>
        <button type="button" class="tp-tool-pill" :class="{ 'is-active': activePreset === 'indiebook' }" data-rule-preset="indiebook" @click="selectPreset('indiebook')">
          {{ isZh ? '自定义独立书站模板' : 'Custom Indie Book Site' }}
        </button>
        <button type="button" class="tp-tool-pill is-warn" :class="{ 'is-active': activePreset === 'unsafe' }" data-rule-preset="unsafe" @click="selectPreset('unsafe')">
          {{ isZh ? '危险规则拦截演示' : 'Unsafe Rule (Demo)' }}
        </button>
      </div>

      <div class="tp-url-test-row">
        <input
          v-model="sampleUrl"
          type="url"
          class="tp-tool-input"
          data-rule-url-input
          :placeholder="isZh ? '粘贴样本作品页 URL 测试匹配与 ID 提取' : 'Paste a sample work URL to test matching & ID extraction'"
          :aria-label="isZh ? '测试作品页 URL' : 'Sample work URL'"
        />
        <div class="tp-sample-chips">
          <button
            v-for="u in RULE_PRESETS[activePreset].samples"
            :key="u"
            type="button"
            class="tp-sample-chip"
            @click="sampleUrl = u"
          >
            {{ u.replace(/^https?:\/\//, '').slice(0, 34) }}
          </button>
        </div>
      </div>
    </div>

    <div class="tp-tool-grid">
      <div class="tp-tool-pane">
        <div class="tp-pane-label">
          <span>site-rules.json</span>
          <span class="tp-pane-meta">{{ (validation.byteLength / 1024).toFixed(1) }} KB / 512 KB</span>
        </div>
        <textarea
          v-model="ruleInput"
          class="tp-tool-textarea"
          spellcheck="false"
          rows="17"
          :aria-label="isZh ? '可编辑站点规则包 JSON' : 'Editable site-rules JSON'"
        ></textarea>
      </div>

      <div class="tp-tool-pane">
        <div class="tp-pane-label">
          <span>{{ isZh ? '安全校验与 URL 提取测试' : 'Security Check & URL Matcher' }}</span>
          <span class="tp-status-badge" :class="validation.valid ? 'is-ok' : 'is-err'" data-rule-status-badge>
            {{ validation.valid
              ? (isZh ? `安全通过 · ${validation.rules.length} 条规则` : `Safe & Valid · ${validation.rules.length} rule(s)`)
              : (isZh ? `已拦截 · ${validation.diagnostics.length} 项违规` : `Blocked · ${validation.diagnostics.length} issue(s)`) }}
          </span>
        </div>

        <ul v-if="validation.diagnostics.length > 0" class="tp-diag-list" data-rule-diagnostics>
          <li v-for="(d, idx) in validation.diagnostics" :key="idx" class="tp-diag-item is-err">
            <code>{{ d.path }}</code>
            <span>{{ d.message }}</span>
          </li>
        </ul>
        <div v-else class="tp-diag-ok">
          {{ isZh ? '与 extension-store CI 同源校验通过：零远程 JS、无 ReDoS、显式主机名、安全 JSON-LD 路径。' : 'Matches extension-store CI checks: zero remote JS, ReDoS-safe regex, concrete hosts, safe JSON-LD.' }}
        </div>

        <div class="tp-match-box" :class="matchResult.matched ? 'is-matched' : 'is-miss'" data-url-match-result>
          <div class="tp-match-title">{{ isZh ? '样本 URL 匹配结果' : 'Sample URL Match Result' }}</div>
          <template v-if="matchResult.matched">
            <div class="tp-match-kv"><span>{{ isZh ? '命中规则' : 'Matched Rule' }}</span><code>{{ matchResult.ruleId }}</code></div>
            <div class="tp-match-kv"><span>{{ isZh ? '提取来源键' : 'Source Key' }}</span><code data-extracted-source-key>{{ matchResult.sourceKey }}</code></div>
            <div class="tp-match-kv"><span>{{ isZh ? '目标媒介' : 'Category' }}</span><code>{{ matchResult.category }}</code></div>
            <div class="tp-match-kv"><span>{{ isZh ? '标准链接' : 'Canonical' }}</span><code>{{ matchResult.canonicalUrl }}</code></div>
          </template>
          <p v-else class="tp-match-miss">{{ matchResult.reason }}</p>
        </div>

        <div class="tp-pr-box">
          <div class="tp-pane-label">
            <span>{{ isZh ? 'extension-store registry.json PR 片段' : 'extension-store registry.json PR Snippet' }}</span>
            <button type="button" class="tp-copy-pr-btn" data-copy-pr-btn @click="copyPrSnippet">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span>{{ copiedPr ? (isZh ? '已复制' : 'Copied') : (isZh ? '复制 JSON' : 'Copy JSON') }}</span>
            </button>
          </div>
          <pre class="tp-pr-pre"><code>{{ prSnippet }}</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>
