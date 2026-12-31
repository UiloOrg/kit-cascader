<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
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
      { value: 'nanjing', label: '南京', children: [{ value: 'xuanwu', label: '玄武区' }] },
    ],
  },
];

const value = ref('xihu');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    show-path
    separator=" › "
    placeholder="选择地区"
    aria-label="自定义路径分隔符"
  />
</template>
