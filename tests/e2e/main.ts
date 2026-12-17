import '../../../../commons/style/src/style.css';
import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import ChangeOnSelectDemo from '../../examples/ChangeOnSelectDemo.vue';
import CollapseTagsDemo from '../../examples/CollapseTagsDemo.vue';
import EventsDemo from '../../examples/EventsDemo.vue';
import ExpandTriggerDemo from '../../examples/ExpandTriggerDemo.vue';
import FieldNamesDemo from '../../examples/FieldNamesDemo.vue';
import LazyDemo from '../../examples/LazyDemo.vue';
import LoadingDemo from '../../examples/LoadingDemo.vue';
import MultipleDemo from '../../examples/MultipleDemo.vue';
import SearchableDemo from '../../examples/SearchableDemo.vue';
import SeparatorDemo from '../../examples/SeparatorDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import SlotsDemo from '../../examples/SlotsDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const demos = {
  basic: BasicDemo,
  sizes: SizesDemo,
  searchable: SearchableDemo,
  changeOnSelect: ChangeOnSelectDemo,
  multiple: MultipleDemo,
  collapseTags: CollapseTagsDemo,
  expandTrigger: ExpandTriggerDemo,
  lazy: LazyDemo,
  fieldNames: FieldNamesDemo,
  separator: SeparatorDemo,
  loading: LoadingDemo,
  states: StatesDemo,
  slots: SlotsDemo,
  events: EventsDemo,
  coverage: CoverageDemo,
};

const key = new URLSearchParams(window.location.search).get('demo') ?? 'basic';
createApp(demos[key as keyof typeof demos] ?? BasicDemo).mount('#app');
