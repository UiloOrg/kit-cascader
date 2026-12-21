import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UCascader',
      slug: 'cascader',
      siteId: 'kit',
      sitePath: 'components/cascader',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.0',
      examplesOrder: [
        'BasicDemo',
        'SizesDemo',
        'SearchableDemo',
        'ChangeOnSelectDemo',
        'MultipleDemo',
        'CollapseTagsDemo',
        'ExpandTriggerDemo',
        'LazyDemo',
        'FieldNamesDemo',
        'SeparatorDemo',
        'LoadingDemo',
        'StatesDemo',
        'SlotsDemo',
        'EventsDemo',
      ],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
