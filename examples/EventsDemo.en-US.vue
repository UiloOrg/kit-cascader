<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption, type CascaderValue } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      { value: 'xihu', label: 'Xihu' },
      { value: 'binjiang', label: 'Binjiang' },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const value = ref<CascaderValue[]>(['xihu']);
const lastEvent = ref('None');

const describe = (input: CascaderValue | CascaderValue[]): string =>
  Array.isArray(input) ? input.join(', ') : String(input);

const onUpdate = (input: CascaderValue | CascaderValue[]): void => {
  lastEvent.value = `Update: ${describe(input)}`;
};
const onChange = (input: CascaderValue | CascaderValue[]): void => {
  lastEvent.value = `Change: ${describe(input)}`;
};
const onSearch = (query: string): void => {
  lastEvent.value = `Search: ${query || 'empty'}`;
};
const onExpand = (path: CascaderValue[]): void => {
  lastEvent.value = `Expand: ${path.join(' / ')}`;
};
const onVisible = (open: boolean): void => {
  lastEvent.value = `Visible: ${open ? 'open' : 'closed'}`;
};
const onRemove = (removed: CascaderValue): void => {
  lastEvent.value = `Remove: ${removed}`;
};
const onFocus = (): void => {
  lastEvent.value = 'Focus';
};
const onBlur = (): void => {
  lastEvent.value = 'Blur';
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
      aria-label="Events"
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
