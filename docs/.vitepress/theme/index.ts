import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import ShowcaseTabs from './components/ShowcaseTabs.vue';
import BipartiteGraph from './components/BipartiteGraph.vue';
import EcosystemGrid from './components/EcosystemGrid.vue';
import ProtocolPlayground from './components/ProtocolPlayground.vue';
import RulePackValidator from './components/RulePackValidator.vue';
import ArchitectureDiagram from './components/ArchitectureDiagram.vue';
import './custom.css';
import './playground.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ShowcaseTabs', ShowcaseTabs);
    app.component('BipartiteGraph', BipartiteGraph);
    app.component('EcosystemGrid', EcosystemGrid);
    app.component('ProtocolPlayground', ProtocolPlayground);
    app.component('RulePackValidator', RulePackValidator);
    app.component('ArchitectureDiagram', ArchitectureDiagram);
  },
} satisfies Theme;
