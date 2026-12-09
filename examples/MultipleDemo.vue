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

const value = ref<CascaderValue[]>(['xihu', 'pudong']);
const strategy = ref<CascaderCheckedStrategy>('parent');

const strategies: { value: CascaderCheckedStrategy; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'parent', label: '父级' },
  { value: 'child', label: '子级' },
];
</script>

<template>
  <div class="demo-field">
    <span id="multiple-label" class="demo-label">多选地区</span>
    <div class="demo-strategies" role="group" aria-label="多选策略">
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
      placeholder="选择地区"
    />
    <span id="multiple-hint" class="demo-hint">
      至少选择一个，最多三个；选中父级会替换其已选子级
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
