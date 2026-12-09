<script setup lang="ts">
import { ref } from 'vue';

import {
  UCascader,
  type CascaderCheckedStrategy,
  type CascaderOption,
  type CascaderValue,
} from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          { value: 'xihu', label: 'Xihu' },
          { value: 'binjiang', label: 'Binjiang' },
        ],
      },
      {
        value: 'ningbo',
        label: 'Ningbo',
        children: [{ value: 'haishu', label: 'Haishu' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [{ value: 'xuanwu', label: 'Xuanwu' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: 'Shanghai',
    children: [{ value: 'pudong', label: 'Pudong New Area' }],
  },
];

const value = ref<CascaderValue[]>(['xihu', 'pudong']);
const strategy = ref<CascaderCheckedStrategy>('parent');

const strategies: { value: CascaderCheckedStrategy; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'parent', label: 'Parent' },
  { value: 'child', label: 'Child' },
];
</script>

<template>
  <div class="demo-field">
    <span id="multiple-label" class="demo-label">Multiple regions</span>
    <div class="demo-strategies" role="group" aria-label="Checked strategy">
      <button
        v-for="item in strategies"
        :key="item.value"
        type="button"
        class="demo-strategy"
        :class="{ 'is-active': strategy === item.value }"
        @click="strategy = item.value"
      >
        {{ item.label }}
      </button>
    </div>
    <UCascader
      id="multiple-cascader"
      v-model="value"
      :options="options"
      multiple
      change-on-select
      :show-checked-strategy="strategy"
      searchable
      show-path
      clearable
      :min="1"
      :max="3"
      name="region"
      aria-labelledby="multiple-label"
      aria-describedby="multiple-hint"
      placeholder="Select regions"
    />
    <span id="multiple-hint" class="demo-hint">
      Choose at least one and at most three; selecting a parent replaces its selected children
    </span>
  </div>
</template>

<style scoped>
.demo-field {
  display: grid;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.demo-label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-strategies {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-1);
}

.demo-strategy {
  min-height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-2);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
  font-size: var(--uilo-font-size-12);
}

.demo-strategy.is-active {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}
</style>
