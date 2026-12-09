<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [{ value: 'xihu', label: '西湖区' }],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const value = ref('xihu');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">触发器与选项</h3>
      <UCascader
        id="slots-cascader"
        v-model="value"
        :options="options"
        placeholder="自定义内容"
        aria-label="自定义内容"
      >
        <template #prefix><span class="demo-badge">区</span></template>
        <template #suffix><span class="demo-badge">域</span></template>
        <template #option="{ option, selected }">
          <span class="demo-option">{{ selected ? '●' : '○' }} {{ option.label }}</span>
        </template>
        <template #sub-component-drawer-header>
          <span class="demo-title">选择地区</span>
        </template>
      </UCascader>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态与内部标题</h3>
      <UCascader
        id="slots-empty"
        v-model="emptyValue"
        :options="[]"
        placeholder="空数据"
        aria-label="空数据"
      >
        <template #empty>
          <span class="demo-empty">没有可选地区</span>
        </template>
        <template #sub-component-popover-title>
          <span class="demo-title">选择地区</span>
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
