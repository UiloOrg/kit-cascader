<script setup lang="ts">
import { ref } from 'vue';

import {
  UCascader,
  type CascaderExpose,
  type CascaderOption,
  type CascaderValue,
} from '@uilo/kit-cascader';

const baseOptions: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [{ value: 'xihu', label: '西湖区' }],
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
];

const exposeRef = ref<CascaderExpose | null>(null);
const exposeValue = ref<CascaderValue>('xihu');
const exposeOutput = ref('');

const readExpose = (): void => {
  const instance = exposeRef.value;
  if (!instance) {
    exposeOutput.value = 'missing';
    return;
  }
  exposeOutput.value = [
    instance.root ? instance.root.className : 'no-root',
    instance.subComponents.popover ? 'popover' : 'no-popover',
    instance.subComponents.drawer ? 'drawer' : 'no-drawer',
  ].join('|');
};
const openExpose = (): void => exposeRef.value?.open();
const closeExpose = (): void => exposeRef.value?.close();
const focusExpose = (): void => exposeRef.value?.focus();
const clearExpose = (): void => exposeRef.value?.clear();

const reactiveOptions = ref<CascaderOption[]>([
  {
    value: 'alpha',
    label: '初始选项',
    children: [{ value: 'alpha-child', label: '初始子级', isLeaf: true }],
  },
]);
const reactiveValue = ref<CascaderValue>('');
const switchOptions = (): void => {
  reactiveOptions.value = [
    {
      value: 'beta',
      label: '刷新选项',
      children: [{ value: 'beta-child', label: '刷新子级', isLeaf: true }],
    },
  ];
};

const emptyValue = ref<CascaderValue>('');
const disabledValue = ref<CascaderValue>('');
const disabledOptions: CascaderOption[] = [
  { value: 'disabled-a', label: '禁用甲', disabled: true },
  { value: 'disabled-b', label: '禁用乙', disabled: true },
];

const lazyValue = ref<CascaderValue>('');
const lazyAttempts = new Map<string, number>();
const lazyOptions: CascaderOption[] = [
  { value: 'ok', label: '成功' },
  { value: 'slow', label: '慢加载' },
  { value: 'fail', label: '失败重试' },
];
const lazyLoad = (option: CascaderOption): Promise<CascaderOption[]> => {
  const key = String(option.value);
  if (key === 'fail') {
    const attempts = (lazyAttempts.get(key) ?? 0) + 1;
    lazyAttempts.set(key, attempts);
    if (attempts === 1) return Promise.reject(new Error('load failed'));
    return Promise.resolve([{ value: 'fail-child', label: '恢复子级', isLeaf: true }]);
  }
  const delay = key === 'slow' ? 1500 : 80;
  return new Promise((resolve) => {
    window.setTimeout(() => {
      const map: Record<string, CascaderOption[]> = {
        ok: [{ value: 'ok-child', label: '成功子级', isLeaf: true }],
        slow: [{ value: 'slow-child', label: '慢子级', isLeaf: true }],
      };
      resolve(map[key] ?? []);
    }, delay);
  });
};

const hoverLazyValue = ref<CascaderValue>('');
const hoverLazyOptions: CascaderOption[] = [{ value: 'hover-root', label: '悬停根' }];
const hoverLazyLoad = (): Promise<CascaderOption[]> =>
  new Promise((resolve) => {
    window.setTimeout(() => {
      resolve([{ value: 'hover-child', label: '悬停子级', isLeaf: true }]);
    }, 300);
  });
</script>

<template>
  <div class="coverage-demo">
    <section class="coverage-demo__item">
      <button id="expose-read" type="button" @click="readExpose">读取实例</button>
      <button id="expose-open" type="button" @click="openExpose">打开面板</button>
      <button id="expose-close" type="button" @click="closeExpose">关闭面板</button>
      <button id="expose-focus" type="button" @click="focusExpose">聚焦触发器</button>
      <button id="expose-clear" type="button" @click="clearExpose">清空值</button>
      <span id="expose-output">{{ exposeOutput }}</span>
      <span id="expose-value">{{ exposeValue }}</span>
      <UCascader
        id="expose-cascader"
        ref="exposeRef"
        v-model="exposeValue"
        :options="baseOptions"
        placeholder="选择地区"
        aria-label="实例暴露"
      />
    </section>

    <section class="coverage-demo__item">
      <button id="switch-options" type="button" @click="switchOptions">切换选项</button>
      <UCascader
        id="reactive-cascader"
        v-model="reactiveValue"
        :options="reactiveOptions"
        placeholder="动态选项"
        aria-label="动态选项"
      />
    </section>

    <section class="coverage-demo__item">
      <UCascader
        id="empty-cascader"
        v-model="emptyValue"
        :options="[]"
        placeholder="空选项"
        aria-label="空选项"
      />
      <UCascader
        id="all-disabled-cascader"
        v-model="disabledValue"
        :options="disabledOptions"
        placeholder="全部禁用"
        aria-label="全部禁用"
      />
    </section>

    <section class="coverage-demo__item">
      <UCascader
        id="lazy-cascader"
        v-model="lazyValue"
        :options="lazyOptions"
        lazy
        searchable
        :load-data="lazyLoad"
        show-path
        placeholder="懒加载选项"
        aria-label="懒加载选项"
      />
      <UCascader
        id="lazy-hover-cascader"
        v-model="hoverLazyValue"
        :options="hoverLazyOptions"
        lazy
        expand-trigger="hover"
        :load-data="hoverLazyLoad"
        show-path
        placeholder="悬停懒加载"
        aria-label="悬停懒加载"
      />
    </section>
  </div>
</template>

<style scoped>
.coverage-demo {
  display: grid;
  gap: var(--uilo-space-3);
}

.coverage-demo__item {
  display: grid;
  gap: var(--uilo-space-1);
  min-width: 0;
}
</style>
