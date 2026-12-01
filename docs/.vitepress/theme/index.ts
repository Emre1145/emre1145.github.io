import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import ShowcaseTabs from './components/ShowcaseTabs.vue';
import BipartiteGraph from './components/BipartiteGraph.vue';
import EcosystemGrid from './components/EcosystemGrid.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ShowcaseTabs', ShowcaseTabs);
    app.component('BipartiteGraph', BipartiteGraph);
    app.component('EcosystemGrid', EcosystemGrid);
  },
} satisfies Theme;
