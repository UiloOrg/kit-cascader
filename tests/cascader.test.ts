import { UPopover } from '@uilo/kit-popover';
import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { UCascader as UCascaderFromIndex, type CascaderOption } from '../src';
import UCascader from '../src/UCascader.vue';
import {
  applyCascaderCheckedStrategy,
  collectCascaderDescendantValues,
  DEFAULT_CASCADER_FIELD_NAMES,
  filterCascaderInfos,
  flattenCascaderOptions,
  formatCascaderParentPath,
  formatCascaderPath,
  normalizeCascaderOptions,
  sameCascaderValue,
  splitCascaderMatches,
} from '../src/cascader-helpers';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖区' },
          { value: 'binjiang', label: '滨江区' },
        ],
      },
      {
        value: 'ningbo',
        label: '宁波',
        children: [{ value: 'haishu', label: '海曙区' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [
      {
        value: 'nanjing',
        label: '南京',
        children: [{ value: 'xuanwu', label: '玄武区' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: '上海',
    children: [{ value: 'pudong', label: '浦东新区' }],
  },
];

const columns = (): HTMLElement[] => [
  ...document.querySelectorAll<HTMLElement>('.u-cascader__column'),
];
const optionsIn = (column: HTMLElement): HTMLElement[] => [
  ...column.querySelectorAll<HTMLElement>('.u-cascader__option'),
];
const optionByText = (text: string): HTMLElement | undefined =>
  [...document.querySelectorAll<HTMLElement>('.u-cascader__option')].find((element) =>
    element.textContent?.includes(text),
  );
const click = async (element: Element | null | undefined): Promise<void> => {
  if (!element) throw new Error('element not found');
  (element as HTMLElement).click();
  await nextTick();
  await nextTick();
};
const press = async (target: Element | null | undefined, key: string): Promise<void> => {
  if (!target) throw new Error('target not found');
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  await nextTick();
  await nextTick();
};

afterEach(() => {
  document.documentElement.removeAttribute('data-uilo-touch');
  document.body.innerHTML = '';
});

describe('cascader helpers', () => {
  it('展平树并保留层级与完整路径', () => {
    const flat = flattenCascaderOptions(options);
    const xihu = flat.find((info) => info.option.value === 'xihu');
    expect(xihu?.level).toBe(2);
    expect(xihu?.path.map((option) => option.label)).toEqual(['浙江', '杭州', '西湖区']);
  });

  it('按关键词过滤并保留路径', () => {
    const flat = flattenCascaderOptions(options);
    const matches = filterCascaderInfos(flat, '玄武');
    expect(matches.map((info) => info.option.value)).toEqual(['xuanwu']);
    expect(formatCascaderParentPath(matches[0]!)).toBe('江苏 / 南京');
  });

  it('按 showPath 输出标签并比较值', () => {
    const flat = flattenCascaderOptions(options);
    const xihu = flat.find((info) => info.option.value === 'xihu')!;
    expect(formatCascaderPath(xihu, false)).toBe('西湖区');
    expect(formatCascaderPath(xihu, true)).toBe('浙江 / 杭州 / 西湖区');
    expect(sameCascaderValue(1, '1')).toBe(true);
  });

  it('按关键词切分命中片段', () => {
    expect(splitCascaderMatches('玄武区', '玄武')).toEqual([
      { text: '玄武', matched: true },
      { text: '区', matched: false },
    ]);
    expect(splitCascaderMatches('浙江 / 杭州', '杭州')).toEqual([
      { text: '浙江 / ', matched: false },
      { text: '杭州', matched: true },
    ]);
    expect(splitCascaderMatches('浙江', '')).toEqual([{ text: '浙江', matched: false }]);
  });

  it('按字段映射规范化选项并保留原始字段', () => {
    const raw = [{ id: 'a', name: 'A', items: [{ id: 'a1', name: 'A1' }], meta: 1 }];
    const normalized = normalizeCascaderOptions(raw, {
      ...DEFAULT_CASCADER_FIELD_NAMES,
      value: 'id',
      label: 'name',
      children: 'items',
    });
    expect(normalized[0]?.value).toBe('a');
    expect(normalized[0]?.label).toBe('A');
    expect(normalized[0]?.children?.[0]?.value).toBe('a1');
    expect(normalized[0]?.meta).toBe(1);
  });

  it('多选策略替换后代、祖先或全部保留', () => {
    const flat = flattenCascaderOptions(options);
    const zhejiang = flat.find((info) => info.option.value === 'zhejiang')!;
    const xihu = flat.find((info) => info.option.value === 'xihu')!;
    expect(collectCascaderDescendantValues(zhejiang.option)).toEqual([
      'hangzhou',
      'xihu',
      'binjiang',
      'ningbo',
      'haishu',
    ]);
    expect(applyCascaderCheckedStrategy(['xihu'], zhejiang, 'parent')).toEqual(['zhejiang']);
    expect(applyCascaderCheckedStrategy(['zhejiang'], xihu, 'parent')).toEqual(['zhejiang']);
    expect(applyCascaderCheckedStrategy(['zhejiang'], xihu, 'child')).toEqual(['xihu']);
    expect(applyCascaderCheckedStrategy(['xihu'], zhejiang, 'all')).toEqual(['xihu', 'zhejiang']);
  });
});

describe('UCascader', () => {
  it('入口导出与组件文件默认导出一致', () => {
    expect(UCascaderFromIndex).toBe(UCascader);
  });

  it('单选逐级展开并在叶子选中后回填关闭', async () => {
    const wrapper = mount(UCascader, {
      props: { options, placeholder: '请选择地区' },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    expect(columns()).toHaveLength(1);

    await click(optionsIn(columns()[0]!)[0]);
    expect(columns()).toHaveLength(2);

    await click(optionsIn(columns()[1]!)[0]);
    expect(columns()).toHaveLength(3);

    await click(optionsIn(columns()[2]!)[0]);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['xihu']);
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['xihu']);
    expect(document.querySelector('.u-cascader__panel')).toBeNull();
    wrapper.unmount();
  });

  it('changeOnSelect 选中父级并发出 expand', async () => {
    const wrapper = mount(UCascader, {
      props: { options, changeOnSelect: true },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await click(optionsIn(columns()[0]!)[0]);
    expect(wrapper.emitted('expand')?.at(-1)).toEqual([
      ['zhejiang'],
      expect.objectContaining({ value: 'zhejiang' }),
    ]);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['zhejiang']);
    expect(document.querySelector('.u-cascader__panel')).toBeNull();
    wrapper.unmount();
  });

  it('多选累加、使用 UTag 展示并支持删除', async () => {
    const wrapper = mount(UCascader, {
      props: { options, multiple: true, modelValue: [] },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await click(optionsIn(columns()[0]!)[0]);
    await click(optionsIn(columns()[1]!)[0]);
    await click(optionByText('西湖区'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['xihu']]);
    await wrapper.setProps({ modelValue: ['xihu'] });
    await nextTick();

    await click(optionByText('滨江区'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['xihu', 'binjiang']]);
    await wrapper.setProps({ modelValue: ['xihu', 'binjiang'] });
    await nextTick();
    expect(wrapper.findAll('.u-tag')).toHaveLength(2);

    await click(wrapper.find('.u-tag__close').element);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['binjiang']]);
    await wrapper.setProps({ modelValue: ['binjiang'] });
    await nextTick();
    expect(wrapper.findAll('.u-tag')).toHaveLength(1);
    wrapper.unmount();
  });

  it('搜索命中展示父级路径并选中叶子', async () => {
    const wrapper = mount(UCascader, {
      props: { options, searchable: true },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    const search = document.querySelector<HTMLInputElement>('.u-cascader__search');
    search!.value = '玄武';
    search!.dispatchEvent(new Event('input'));
    await nextTick();
    await nextTick();

    const results = [...document.querySelectorAll<HTMLElement>('.u-cascader__result')];
    expect(results).toHaveLength(1);
    expect(results[0]?.textContent).toContain('玄武区');
    expect(results[0]?.textContent).toContain('江苏 / 南京');
    await click(optionByText('玄武区'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['xuanwu']);
    expect(wrapper.emitted('search')?.at(-1)).toEqual(['']);
    wrapper.unmount();
  });

  it('键盘上下左右、Home/End、Enter 与 Esc 焦点返回', async () => {
    const wrapper = mount(UCascader, {
      props: { options },
      attachTo: document.body,
    });
    const root = wrapper.find('.u-cascader').element as HTMLElement;
    root.focus();
    await press(root, 'Enter');
    expect(document.querySelector('.u-cascader__panel')).not.toBeNull();
    expect(document.activeElement?.textContent).toContain('浙江');

    await press(document.activeElement, 'End');
    expect(document.activeElement?.textContent).toContain('上海');
    await press(document.activeElement, 'Home');
    expect(document.activeElement?.textContent).toContain('浙江');

    await press(document.activeElement, 'ArrowRight');
    expect(document.activeElement?.textContent).toContain('杭州');
    await press(document.activeElement, 'ArrowDown');
    expect(document.activeElement?.textContent).toContain('宁波');
    await press(document.activeElement, 'Enter');
    expect(document.activeElement?.textContent).toContain('海曙区');
    await press(document.activeElement, 'Enter');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['haishu']);
    expect(document.querySelector('.u-cascader__panel')).toBeNull();
    expect(document.activeElement).toBe(root);

    await press(root, 'Enter');
    expect(document.activeElement?.textContent).toContain('海曙区');
    await press(document.activeElement, 'Escape');
    expect(document.querySelector('.u-cascader__panel')).toBeNull();
    expect(document.activeElement).toBe(root);
    wrapper.unmount();
  });

  it('透传 popover、tag 配置并支持属性插槽', async () => {
    const wrapper = mount(UCascader, {
      props: {
        options,
        multiple: true,
        modelValue: ['xihu'],
        subComponents: {
          popover: { props: { placement: 'top' } },
          tag: { props: { variant: 'brand' } },
        },
      },
      attachTo: document.body,
    });
    expect(wrapper.findComponent(UPopover).props('placement')).toBe('top');
    expect(wrapper.find('.u-tag--brand').exists()).toBe(true);
    wrapper.unmount();
  });

  it('模板插槽优先于 subComponents 插槽函数', async () => {
    const wrapper = mount(UCascader, {
      props: {
        options,
        subComponents: {
          popover: { slots: { title: () => h('span', { class: 'attribute-title' }, 'A') } },
        },
      },
      slots: {
        'sub-component-popover-title': () => h('span', { class: 'template-title' }, 'T'),
      },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    expect(document.querySelector('.template-title')).not.toBeNull();
    expect(document.querySelector('.attribute-title')).toBeNull();
    wrapper.unmount();
  });

  it('subComponents 插槽函数在无模板插槽时生效', async () => {
    const wrapper = mount(UCascader, {
      props: {
        options,
        subComponents: {
          popover: { slots: { title: () => h('span', { class: 'attribute-title' }, 'A') } },
        },
      },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    expect(document.querySelector('.attribute-title')).not.toBeNull();
    wrapper.unmount();
  });

  it('空态与只读不可打开', async () => {
    const empty = mount(UCascader, {
      props: { options: [] },
      attachTo: document.body,
    });
    await click(empty.find('.u-cascader').element);
    expect(document.querySelector('.u-cascader__empty')?.textContent).toContain('暂无数据');
    empty.unmount();

    const readOnly = mount(UCascader, {
      props: { options, readOnly: true },
      attachTo: document.body,
    });
    await click(readOnly.find('.u-cascader').element);
    expect(document.querySelector('.u-cascader__panel')).toBeNull();
    readOnly.unmount();
  });

  it('触屏使用抽屉，多选草稿确认后回填并返回焦点', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UCascader, {
      props: {
        options,
        multiple: true,
        modelValue: ['xihu'],
        placeholder: '选择地区',
        min: 1,
        max: 3,
        subComponents: { drawer: { props: { side: 'right' } } },
      },
      attachTo: document.body,
    });
    const root = wrapper.find('.u-cascader').element as HTMLElement;
    await click(root);
    expect(document.querySelector('.u-drawer')).not.toBeNull();
    expect(document.querySelector('.u-drawer__panel--right')).toBeNull();

    await click(optionByText('滨江区'));
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(document.querySelectorAll('.u-drawer .u-tag')).toHaveLength(2);

    await click(document.querySelector('[data-uilo-drawer-action="confirm"]'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['xihu', 'binjiang']]);
    await vi.waitFor(() => {
      expect(document.querySelector('.u-drawer')).toBeNull();
    });
    expect(document.activeElement).toBe(root);
    wrapper.unmount();
  });

  it('hover 展开触发方式悬停展开并点击选择', async () => {
    const wrapper = mount(UCascader, {
      props: { options, expandTrigger: 'hover' },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    expect(columns()).toHaveLength(1);

    document.querySelector('.u-cascader__option')!.dispatchEvent(new MouseEvent('mouseenter'));
    await nextTick();
    expect(columns()).toHaveLength(2);
    expect(wrapper.emitted('expand')?.at(-1)?.[0]).toEqual(['zhejiang']);

    await click(optionsIn(columns()[1]!)[0]);
    expect(columns()).toHaveLength(3);
    await click(optionsIn(columns()[2]!)[0]);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['xihu']);
    wrapper.unmount();
  });

  it('collapseTags 折叠标签并支持点击展开', async () => {
    const wrapper = mount(UCascader, {
      props: {
        options,
        multiple: true,
        collapseTags: true,
        maxCollapseTags: 1,
        modelValue: ['xihu', 'pudong', 'haishu'],
      },
      attachTo: document.body,
    });
    expect(wrapper.findAll('.u-tag:not(.u-cascader__collapsed)')).toHaveLength(1);
    const collapsed = wrapper.find('.u-cascader__collapsed');
    expect(collapsed.text()).toBe('+2');
    expect(collapsed.attributes('title')).toContain('浦东新区');

    await click(collapsed.element);
    expect(wrapper.findAll('.u-tag:not(.u-cascader__collapsed)')).toHaveLength(3);
    expect(wrapper.find('.u-cascader__collapsed').text()).toBe('收起');
    expect(wrapper.find('.u-cascader__collapsed').attributes('aria-expanded')).toBe('true');

    await click(wrapper.find('.u-cascader__collapsed').element);
    expect(wrapper.findAll('.u-tag:not(.u-cascader__collapsed)')).toHaveLength(1);
    expect(wrapper.find('.u-cascader__collapsed').text()).toBe('+2');
    wrapper.unmount();
  });

  it('loading 展示骨架并写入 aria-busy', async () => {
    const wrapper = mount(UCascader, {
      props: { options, loading: true },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    expect(document.querySelector('.u-cascader__skeleton')).not.toBeNull();
    expect(columns()).toHaveLength(0);
    expect(document.querySelector('.u-cascader__panel')?.getAttribute('aria-busy')).toBe('true');
    wrapper.unmount();
  });

  it('搜索结果加粗命中片段', async () => {
    const wrapper = mount(UCascader, {
      props: { options, searchable: true },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    const search = document.querySelector<HTMLInputElement>('.u-cascader__search');
    search!.value = '玄武';
    search!.dispatchEvent(new Event('input'));
    await nextTick();
    await nextTick();

    const match = document.querySelector('.u-cascader__result .u-cascader__match');
    expect(match?.tagName).toBe('STRONG');
    expect(match?.textContent).toBe('玄武');
    wrapper.unmount();
  });

  it('单选切换分支后只高亮当前路径', async () => {
    const wrapper = mount(UCascader, {
      props: { options, modelValue: 'xihu' },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await vi.waitFor(() => expect(document.querySelector('.u-cascader__panel')).not.toBeNull());

    await click(optionByText('江苏'));
    await nextTick();
    expect(optionByText('浙江')?.classList.contains('is-selected-path')).toBe(false);
    expect(optionByText('江苏')?.classList.contains('is-selected-path')).toBe(true);

    await click(optionByText('南京'));
    await nextTick();
    await click(optionByText('玄武区'));
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['xuanwu']);

    await wrapper.setProps({ modelValue: 'xuanwu' });
    await click(wrapper.find('.u-cascader').element);
    await vi.waitFor(() => expect(document.querySelector('.u-cascader__panel')).not.toBeNull());
    expect(optionByText('浙江')?.classList.contains('is-selected-path')).toBe(false);
    expect(optionByText('江苏')?.classList.contains('is-selected-path')).toBe(true);
    expect(optionByText('南京')?.classList.contains('is-selected-path')).toBe(true);
    wrapper.unmount();
  });

  it('移动端层级 tabs 可回跳任意一层', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UCascader, {
      props: { options, modelValue: 'xihu', max: 3 },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await vi.waitFor(() => expect(document.querySelector('.u-cascader__tabs')).not.toBeNull());
    expect(document.querySelectorAll('.u-cascader__tabs [role="tab"]')).toHaveLength(3);

    const firstTab = document.querySelector<HTMLElement>('.u-cascader__tabs [role="tab"]');
    await click(firstTab);
    expect(document.querySelectorAll('.u-cascader__tabs [role="tab"]')).toHaveLength(1);
    expect(document.querySelector('.u-cascader__drill-path')?.textContent).toContain('请选择');

    await click(optionByText('浙江'));
    expect(document.querySelectorAll('.u-cascader__tabs [role="tab"]')).toHaveLength(2);
    expect(document.querySelector('.u-cascader__drill-path')?.textContent).toContain('浙江');
    expect(document.querySelector('.u-cascader__drill-path')?.textContent).not.toContain('杭州');
    wrapper.unmount();
  });

  it('移动端点选即提交保持展开并保留取消按钮', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UCascader, {
      props: { options, multiple: true, modelValue: [], needConfirm: false },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await vi.waitFor(() => expect(document.querySelector('.u-drawer')).not.toBeNull());
    expect(document.querySelector('[data-uilo-drawer-action="cancel"]')).not.toBeNull();
    expect(document.querySelector('[data-uilo-drawer-action="confirm"]')).toBeNull();
    await click(optionByText('浙江'));
    await click(optionByText('杭州'));
    await click(optionByText('西湖区'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['xihu']]);
    expect(document.querySelector('.u-drawer')).not.toBeNull();

    await click(document.querySelector('[data-uilo-drawer-action="cancel"]'));
    await vi.waitFor(() => expect(document.querySelector('.u-drawer')).toBeNull());
    wrapper.unmount();
  });

  it('移动端抽屉标签折叠可展开', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UCascader, {
      props: {
        options,
        multiple: true,
        collapseTags: true,
        maxCollapseTags: 1,
        modelValue: ['xihu', 'pudong', 'haishu'],
      },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await vi.waitFor(() => expect(document.querySelector('.u-drawer')).not.toBeNull());
    const drawer = document.querySelector('.u-drawer')!;
    expect(drawer.querySelectorAll('.u-tag:not(.u-cascader__collapsed)')).toHaveLength(1);
    const collapsed = drawer.querySelector<HTMLElement>('.u-cascader__collapsed')!;
    expect(collapsed.textContent?.trim()).toBe('+2');

    await click(collapsed);
    expect(drawer.querySelectorAll('.u-tag:not(.u-cascader__collapsed)')).toHaveLength(3);
    expect(drawer.querySelector('.u-cascader__collapsed')?.textContent?.trim()).toBe('收起');

    await click(drawer.querySelector<HTMLElement>('.u-cascader__collapsed')!);
    expect(drawer.querySelectorAll('.u-tag:not(.u-cascader__collapsed)')).toHaveLength(1);
    wrapper.unmount();
  });

  it('多选写隐藏 input', () => {
    const wrapper = mount(UCascader, {
      props: { options, multiple: true, modelValue: ['xihu', 'pudong'], name: 'region' },
    });
    const inputs = wrapper.findAll('input[type="hidden"]');
    expect(inputs.map((input) => input.attributes('name'))).toEqual(['region', 'region']);
    expect(inputs.map((input) => input.attributes('value'))).toEqual(['xihu', 'pudong']);
    wrapper.unmount();
  });

  it('fieldNames 支持自定义字段映射', async () => {
    const custom = [{ id: 'a', name: 'A', items: [{ id: 'a1', name: 'A1' }] }];
    const wrapper = mount(UCascader, {
      props: {
        options: custom,
        fieldNames: { value: 'id', label: 'name', children: 'items' },
      },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await click(optionByText('A'));
    await click(optionByText('A1'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['a1']);
    wrapper.unmount();
  });

  it('filterMethod 自定义搜索匹配', async () => {
    const wrapper = mount(UCascader, {
      props: {
        options,
        searchable: true,
        filterMethod: (_query, option) => option.value === 'xuanwu',
      },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    const search = document.querySelector<HTMLInputElement>('.u-cascader__search');
    search!.value = '任意';
    search!.dispatchEvent(new Event('input'));
    await nextTick();
    await nextTick();
    const results = [...document.querySelectorAll<HTMLElement>('.u-cascader__result')];
    expect(results).toHaveLength(1);
    expect(results[0]?.textContent).toContain('玄武区');
    wrapper.unmount();
  });

  it('separator 自定义路径分隔符', async () => {
    const wrapper = mount(UCascader, {
      props: { options, modelValue: 'xihu', showPath: true, separator: ' › ' },
      attachTo: document.body,
    });
    expect(wrapper.find('.u-cascader__value').text()).toBe('浙江 › 杭州 › 西湖区');
    await wrapper.setProps({ searchable: true });
    await click(wrapper.find('.u-cascader').element);
    const search = document.querySelector<HTMLInputElement>('.u-cascader__search');
    search!.value = '玄武';
    search!.dispatchEvent(new Event('input'));
    await nextTick();
    await nextTick();
    expect(document.querySelector('.u-cascader__option-path')?.textContent).toBe('江苏 › 南京');
    wrapper.unmount();
  });

  it('showCheckedStrategy 多选选中父级替换已选子级', async () => {
    const wrapper = mount(UCascader, {
      props: {
        options,
        multiple: true,
        changeOnSelect: true,
        showCheckedStrategy: 'parent',
        modelValue: ['xihu'],
      },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await click(optionByText('浙江'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['zhejiang']]);
    wrapper.unmount();
  });

  it('lazy 展开时调用 loadData 并渲染子级', async () => {
    const loadData = vi.fn(() =>
      Promise.resolve([{ value: 'xihu', label: '西湖区', isLeaf: true }]),
    );
    const wrapper = mount(UCascader, {
      props: {
        options: [{ value: 'zhejiang', label: '浙江' }],
        lazy: true,
        loadData,
      },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await click(optionByText('浙江'));
    expect(loadData).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => expect(optionByText('西湖区')).toBeTruthy());
    await click(optionByText('西湖区'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['xihu']);
    wrapper.unmount();
  });

  it('触发 visibleChange、focus、blur 与 removeTag', async () => {
    const wrapper = mount(UCascader, {
      props: { options, multiple: true, modelValue: ['xihu'] },
      attachTo: document.body,
    });
    const root = wrapper.find('.u-cascader').element as HTMLElement;
    root.focus();
    await nextTick();
    expect(wrapper.emitted('focus')).toHaveLength(1);

    await click(root);
    expect(wrapper.emitted('visibleChange')?.at(-1)).toEqual([true]);

    await click(wrapper.find('.u-tag__close').element);
    expect(wrapper.emitted('removeTag')?.at(-1)).toEqual(['xihu']);

    await click(root);
    expect(wrapper.emitted('visibleChange')?.at(-1)).toEqual([false]);

    root.blur();
    await nextTick();
    expect(wrapper.emitted('blur')).toBeTruthy();
    wrapper.unmount();
  });

  it('clearable 显示清除按钮并清空单选值', async () => {
    const wrapper = mount(UCascader, {
      props: { options, modelValue: 'xihu', clearable: true },
      attachTo: document.body,
    });
    const clear = wrapper.find('.u-cascader__clear');
    expect(clear.exists()).toBe(true);
    await click(clear.element);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['']);
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['']);
    wrapper.unmount();
  });

  it('搜索结果中已选项展示勾选标记', async () => {
    const wrapper = mount(UCascader, {
      props: { options, searchable: true, modelValue: 'xihu' },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    const search = document.querySelector<HTMLInputElement>('.u-cascader__search');
    search!.value = '西湖';
    search!.dispatchEvent(new Event('input'));
    await nextTick();
    await nextTick();
    const check = document.querySelector('.u-cascader__result .u-cascader__check');
    expect(check?.textContent).toBe('✓');
    wrapper.unmount();
  });

  it('移动端抽屉搜索框可渲染并输入', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UCascader, {
      props: { options, searchable: true, modelValue: 'xihu' },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await vi.waitFor(() => expect(document.querySelector('.u-drawer')).not.toBeNull());
    const search = document.querySelector<HTMLInputElement>('.u-drawer .u-cascader__search');
    expect(search).not.toBeNull();
    search!.value = '西湖';
    search!.dispatchEvent(new Event('input'));
    await nextTick();
    await nextTick();
    expect(document.querySelector('.u-drawer .u-cascader__result')?.textContent).toContain(
      '西湖区',
    );
    const check = document.querySelector('.u-drawer .u-cascader__result .u-cascader__check');
    expect(check?.textContent).toBe('✓');
    wrapper.unmount();
  });

  it('移动端加载态展示抽屉骨架', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UCascader, {
      props: { options, loading: true },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await vi.waitFor(() => expect(document.querySelector('.u-drawer')).not.toBeNull());
    expect(document.querySelector('.u-drawer .u-cascader__skeleton--sheet')).not.toBeNull();
    expect(document.querySelectorAll('.u-drawer .u-cascader__skeleton-row')).toHaveLength(6);
    wrapper.unmount();
  });

  it('移动端空数据展示抽屉空态', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UCascader, {
      props: { options: [] },
      attachTo: document.body,
    });
    await click(wrapper.find('.u-cascader').element);
    await vi.waitFor(() => expect(document.querySelector('.u-drawer')).not.toBeNull());
    expect(document.querySelector('.u-drawer .u-cascader__empty')?.textContent).toContain(
      '暂无数据',
    );
    wrapper.unmount();
  });
});
