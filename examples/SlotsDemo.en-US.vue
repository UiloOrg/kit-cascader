<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [{ value: 'xihu', label: 'Xihu' }],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const value = ref('xihu');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Trigger and options</h3>
      <UCascader
        id="slots-cascader"
        v-model="value"
        :options="options"
        placeholder="Custom content"
        aria-label="Custom content"
      >
        <template #prefix><span class="demo-badge">R</span></template>
        <template #suffix><span class="demo-badge">G</span></template>
        <template #option="{ option, selected }">
          <span class="demo-option">{{ selected ? '●' : '○' }} {{ option.label }}</span>
        </template>
        <template #sub-component-drawer-header>
          <span class="demo-title">Select a region</span>
        </template>
      </UCascader>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty state and inner title</h3>
      <UCascader
        id="slots-empty"
        v-model="emptyValue"
        :options="[]"
        placeholder="Empty"
        aria-label="Empty"
      >
        <template #empty>
          <span class="demo-empty">No regions available</span>
        </template>
        <template #sub-component-popover-title>
          <span class="demo-title">Select a region</span>
        </template>
      </UCascader>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-option {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.demo-title {
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty {
  color: var(--uilo-color-text-muted);
}
</style>
