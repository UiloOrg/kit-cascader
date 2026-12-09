<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption, type CascaderValue } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      { value: 'xihu', label: '西湖区' },
      { value: 'binjiang', label: '滨江区' },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const value = ref<CascaderValue[]>(['xihu']);
const lastEvent = ref('暂无');

const describe = (input: CascaderValue | CascaderValue[]): string =>
  Array.isArray(input) ? input.join(', ') : String(input);

const onUpdate = (input: CascaderValue | CascaderValue[]): void => {
  lastEvent.value = `更新：${describe(input)}`;
};
const onChange = (input: CascaderValue | CascaderValue[]): void => {
  lastEvent.value = `变化：${describe(input)}`;
};
const onSearch = (query: string): void => {
  lastEvent.value = `搜索：${query || '空'}`;
};
const onExpand = (path: CascaderValue[]): void => {
  lastEvent.value = `展开：${path.join(' / ')}`;
};
const onVisible = (open: boolean): void => {
  lastEvent.value = `显隐：${open ? '打开' : '关闭'}`;
};
const onRemove = (removed: CascaderValue): void => {
  lastEvent.value = `移除：${removed}`;
};
const onFocus = (): void => {
  lastEvent.value = '聚焦';
};
const onBlur = (): void => {
  lastEvent.value = '失焦';
};
</script>

<template>
  <div class="demo">
    <UCascader
      id="events-cascader"
      v-model="value"
      :options="options"
      multiple
      searchable
      show-path
      clearable
      aria-label="事件"
      @update:model-value="onUpdate"
      @change="onChange"
      @search="onSearch"
      @expand="onExpand"
      @focus="onFocus"
      @blur="onBlur"
      @visible-change="onVisible"
      @remove-tag="onRemove"
    />
    <p class="demo-event">{{ lastEvent }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-event {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
