<script lang="ts">
/**
 * 级联选择值。
 * @en Cascader value.
 */
export type CascaderValue = string | number;

/**
 * 展开触发方式。
 * @en Expansion trigger mode.
 */
export type CascaderExpandTrigger = 'click' | 'hover';

/**
 * 多选值策略。
 * - `all`：保留全部选中值。
 * - `parent`：选中父级时替换其已选后代。
 * - `child`：选中子级时替换其已选祖先，选中父级时不记录父值。
 * @en Checked value strategy.
 */
export type CascaderCheckedStrategy = 'all' | 'parent' | 'child';

/**
 * 选项字段映射，用于对接 id/name/items 等自定义结构。
 * @en Option field mapping for custom data such as id/name/items.
 */
export interface CascaderFieldNames {
  /**
   * 值字段名。
   * @default 'value'
   * @en Value field name.
   */
  value?: string;
  /**
   * 显示文本字段名。
   * @default 'label'
   * @en Label field name.
   */
  label?: string;
  /**
   * 子级字段名。
   * @default 'children'
   * @en Children field name.
   */
  children?: string;
  /**
   * 禁用字段名。
   * @default 'disabled'
   * @en Disabled field name.
   */
  disabled?: string;
  /**
   * 叶子节点标记字段名；懒加载时用于区分叶子和未加载分支。
   * @default 'isLeaf'
   * @en Leaf flag field name; distinguishes leaves from unloaded branches when lazy.
   */
  isLeaf?: string;
}

/**
 * 级联选项节点。
 * @en Cascader option node.
 */
export interface CascaderOption {
  /**
   * 选项值；同一棵树内应保持唯一。使用 fieldNames 时可省略标准字段。
   * @en Option value; should be unique within one tree. Omit standard fields when fieldNames is used.
   */
  value?: CascaderValue;
  /**
   * 显示文本。使用 fieldNames 时可省略标准字段。
   * @en Display text. Omit standard fields when fieldNames is used.
   */
  label?: string;
  /**
   * 子级选项。
   * @en Child options.
   */
  children?: CascaderOption[];
  /**
   * 是否禁用。
   * @en Whether disabled.
   */
  disabled?: boolean;
  /**
   * 是否为叶子节点；懒加载时用于区分叶子和未加载分支。
   * @en Whether the node is a leaf; distinguishes leaves from unloaded branches when lazy.
   */
  isLeaf?: boolean;
  /**
   * 其它自定义字段；配合 fieldNames 使用。
   * @en Additional custom fields used with fieldNames.
   */
  [key: string]: unknown;
}

/**
 * 内部气泡配置。
 * @en Internal popover configuration.
 */
export interface CascaderPopoverPart {
  /**
   * 气泡 props。
   * @en Popover props.
   */
  props?: Partial<PopoverProps>;
  /**
   * 气泡事件。
   * @en Popover events.
   */
  events?: EventHandlers<PopoverEmits>;
  /**
   * 气泡插槽；仅开放标题，内容由级联面板独占。
   * @en Popover slots; only the title is exposed because the panel content is owned by the cascader.
   */
  slots?: {
    title?: PopoverSlots['title'];
  };
}

/**
 * 内部抽屉配置。
 * @en Internal drawer configuration.
 */
export interface CascaderDrawerPart {
  /**
   * 抽屉 props。
   * @en Drawer props.
   */
  props?: Partial<MobileDrawerProps>;
  /**
   * 抽屉事件。
   * @en Drawer events.
   */
  events?: EventHandlers<DrawerEmits>;
  /**
   * 抽屉插槽；仅开放头部。
   * @en Drawer slots; only the header is exposed.
   */
  slots?: {
    header?: DrawerSlots['header'];
  };
}

/**
 * 内部标签配置；多选标签为重复实例，只转发 props 与 events。
 * @en Internal tag configuration; tags are repeated instances, so only props and events are forwarded.
 */
export interface CascaderTagPart {
  /**
   * 标签 props。
   * @en Tag props.
   */
  props?: Partial<TagProps>;
  /**
   * 标签事件。
   * @en Tag events.
   */
  events?: EventHandlers<TagEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部气泡。
   * @en Internal popover.
   */
  popover?: CascaderPopoverPart;
  /**
   * 内部抽屉。
   * @en Internal drawer.
   */
  drawer?: CascaderDrawerPart;
  /**
   * 内部标签。
   * @en Internal tag.
   */
  tag?: CascaderTagPart;
}

/**
 * 级联选择属性。
 * @en Cascader props.
 */
export interface Props {
  /**
   * 双向绑定值；多选时为数组。
   * @en Bound value; an array for multiple selection.
   */
  modelValue?: CascaderValue | CascaderValue[];
  /**
   * 级联选项树。
   * @en Cascader option tree.
   */
  options: CascaderOption[];
  /**
   * 是否多选。
   * @default false
   * @en Whether multiple selection is enabled.
   */
  multiple?: boolean;
  /**
   * 是否显示搜索框。
   * @default false
   * @en Whether the search field is shown.
   */
  searchable?: boolean;
  /**
   * 是否显示清除按钮。
   * @default false
   * @en Whether the clear button is shown.
   */
  clearable?: boolean;
  /**
   * 是否允许选择任意层级；关闭时只有叶子节点可选择。
   * @default false
   * @en Whether any level is selectable; leaves only when disabled.
   */
  changeOnSelect?: boolean;
  /**
   * 展开下一级的方式；hover 时悬停展开、点击选择。
   * @default 'click'
   * @en How the next level expands; hover expands on hover and selects on click.
   */
  expandTrigger?: CascaderExpandTrigger;
  /**
   * 选项字段映射；用于对接 id/name/items 等自定义结构。
   * @en Option field mapping for custom data such as id/name/items.
   */
  fieldNames?: CascaderFieldNames;
  /**
   * 是否启用懒加载；开启后展开未加载节点时调用 loadData。
   * @default false
   * @en Whether lazy loading is enabled; expands call loadData when enabled.
   */
  lazy?: boolean;
  /**
   * 加载子级的函数；仅在 lazy 开启时生效。
   * @en Loads children; only used when lazy is enabled.
   */
  loadData?: (option: CascaderOption) => Promise<CascaderOption[]> | CascaderOption[];
  /**
   * 自定义搜索匹配；返回 true 表示命中。
   * @en Custom search matcher; return true to include the option.
   */
  filterMethod?: (query: string, option: CascaderOption, path: CascaderOption[]) => boolean;
  /**
   * 路径分隔符。
   * @default ' / '
   * @en Path separator.
   */
  separator?: string;
  /**
   * 多选值策略。
   * @default 'all'
   * @en Checked value strategy.
   */
  showCheckedStrategy?: CascaderCheckedStrategy;
  /**
   * 多选时是否折叠超出数量的标签。
   * @default false
   * @en Whether tags beyond the limit collapse in multiple mode.
   */
  collapseTags?: boolean;
  /**
   * 折叠时最多展示的标签数量；其余以 +N 展示。
   * @default 1
   * @en Maximum visible tags when collapsed; the rest render as +N.
   */
  maxCollapseTags?: number;
  /**
   * 是否加载中；展示骨架占位。
   * @default false
   * @en Whether loading; shows a skeleton placeholder.
   */
  loading?: boolean;
  /**
   * 移动端是否显示底部确认操作；关闭后点选即提交，多选仍保留取消按钮。
   * @default true
   * @en Whether to show the bottom confirm action on mobile; selection commits on tap when disabled, and multiple mode still keeps the cancel button.
   */
  needConfirm?: boolean;
  /**
   * 移动面板模式；`auto` 按输入能力切换。
   * @default 'auto'
   * @en Mobile panel mode; `auto` follows the input capability.
   */
  mobileMode?: 'auto' | 'popover' | 'sheet';
  /**
   * 触发器是否显示完整路径。
   * @default false
   * @en Whether the trigger shows the full path.
   */
  showPath?: boolean;
  /**
   * 是否禁用。
   * @default false
   * @en Whether disabled.
   */
  disabled?: boolean;
  /**
   * 是否只读；可聚焦但不可修改。
   * @default false
   * @en Whether read-only; focusable but not editable.
   */
  readOnly?: boolean;
  /**
   * 占位文案，同时作为面板标题的兜底。
   * @en Placeholder text, also the fallback panel title.
   */
  placeholder?: string;
  /**
   * 尺寸档位。
   * @default 'md'
   * @en Size.
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 多选最少选择数量；0 表示不限制。
   * @default 0
   * @en Minimum selected count for multiple mode; 0 means no limit.
   */
  min?: number;
  /**
   * 多选最多选择数量；0 表示不限制。
   * @default 0
   * @en Maximum selected count for multiple mode; 0 means no limit.
   */
  max?: number;
  /**
   * 错误态。
   * @default false
   * @en Invalid state.
   */
  invalid?: boolean;
  /**
   * 是否必填（ARIA）。
   * @default false
   * @en Whether required (ARIA).
   */
  required?: boolean;
  /**
   * 原生 id。
   * @en Native id.
   */
  id?: string;
  /**
   * 原生 name；提交时写入隐藏 input。
   * @en Native name; written to hidden inputs.
   */
  name?: string;
  /**
   * 无可见标签时的可访问名称。
   * @en Accessible name when no visible label is available.
   */
  ariaLabel?: string;
  /**
   * 关联可见标签的 id。
   * @en Id of the visible label.
   */
  ariaLabelledby?: string;
  /**
   * 关联提示或错误文本的 id。
   * @en Id of the hint or error text.
   */
  ariaDescribedby?: string;
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
  subComponents?: SubComponents;
}

/**
 * 级联选择事件。
 * @en Cascader events.
 */
export interface Emits {
  /**
   * 选中值变化。
   * @en Emitted when the value changes.
   */
  'update:modelValue': [value: CascaderValue | CascaderValue[]];
  /**
   * 选中值变化（同原生 change）。
   * @en Emitted when the value changes.
   */
  change: [value: CascaderValue | CascaderValue[]];
  /**
   * 搜索关键词变化。
   * @en Emitted when the search query changes.
   */
  search: [query: string];
  /**
   * 展开某一级节点。
   * @en Emitted when a branch is expanded.
   */
  expand: [path: CascaderValue[], option: CascaderOption];
  /**
   * 触发器获得焦点。
   * @en Emitted when the trigger receives focus.
   */
  focus: [];
  /**
   * 触发器失去焦点。
   * @en Emitted when the trigger loses focus.
   */
  blur: [event: FocusEvent];
  /**
   * 面板打开或关闭。
   * @en Emitted when the panel opens or closes.
   */
  visibleChange: [open: boolean];
  /**
   * 移除一个多选标签。
   * @en Emitted when a selected tag is removed.
   */
  removeTag: [value: CascaderValue];
}

/**
 * 级联选择插槽。
 * @en Cascader slots.
 */
export interface Slots {
  /**
   * 触发器左侧内容。
   * @en Leading trigger content.
   */
  prefix: () => unknown;
  /**
   * 触发器右侧内容。
   * @en Trailing trigger content.
   */
  suffix: () => unknown;
  /**
   * 自定义选项内容。
   * @en Custom option content.
   */
  option: (scope: {
    option: CascaderOption;
    level: number;
    selected: boolean;
    expanded: boolean;
    active: boolean;
    path: CascaderOption[];
  }) => unknown;
  /**
   * 空状态。
   * @en Empty state.
   */
  empty: () => unknown;
  /**
   * 内部气泡标题。
   * @en Inner popover title.
   */
  'sub-component-popover-title'?: () => unknown;
  /**
   * 内部抽屉头部。
   * @en Inner drawer header.
   */
  'sub-component-drawer-header'?: () => unknown;
}

/**
 * 级联选择暴露。
 * @en Cascader expose.
 */
export interface Expose {
  /**
   * 根元素。
   * @en Root element.
   */
  root: HTMLElement | null;
  /**
   * 内部组件实例。
   * @en Internal component instances.
   */
  subComponents: {
    popover: PopoverExpose | null;
    drawer: DrawerExpose | null;
  };
  /**
   * 聚焦触发器。
   * @en Focus the trigger.
   */
  focus: () => void;
  /**
   * 打开面板。
   * @en Open the panel.
   */
  open: () => void;
  /**
   * 关闭面板。
   * @en Close the panel.
   */
  close: () => void;
  /**
   * 清空值。
   * @en Clear the value.
   */
  clear: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize, useUiloLocale } from '@uilo/kit-config';
import { UDrawerActions, UDrawerMobile, useMobileDrawer } from '@uilo/kit-drawer';
import { UPopover } from '@uilo/kit-popover';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { UTag } from '@uilo/kit-tag';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, ref, useSlots, watch } from 'vue';

import {
  applyCascaderCheckedStrategy,
  cascaderPathKey,
  filterCascaderInfos,
  findCascaderInfo,
  flattenCascaderOptions,
  formatCascaderParentPath,
  formatCascaderPath,
  normalizeCascaderOptions,
  resolveCascaderFieldNames,
  sameCascaderValue,
  splitCascaderMatches,
  type CascaderNormalizedOption,
  type CascaderOptionInfo,
  type CascaderTextPart,
} from './cascader-helpers';

import type { DrawerEmits, DrawerExpose, DrawerSlots, MobileDrawerProps } from '@uilo/kit-drawer';
import type { PopoverEmits, PopoverExpose, PopoverProps, PopoverSlots } from '@uilo/kit-popover';
import type { EventHandlers } from '@uilo/kit-sub-components';
import type { TagEmits, TagProps } from '@uilo/kit-tag';

interface CascaderNavItem {
  option: CascaderNormalizedOption;
  info: CascaderOptionInfo;
  level: number;
  column: number;
  index: number;
}

interface CascaderItem {
  value: CascaderValue;
  key: string;
  label: string;
}

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  options: () => [],
  multiple: false,
  searchable: false,
  clearable: false,
  changeOnSelect: false,
  expandTrigger: 'click',
  fieldNames: () => ({}),
  lazy: false,
  loadData: undefined,
  filterMethod: undefined,
  separator: ' / ',
  showCheckedStrategy: 'all',
  collapseTags: false,
  maxCollapseTags: 1,
  loading: false,
  needConfirm: true,
  mobileMode: undefined,
  showPath: false,
  disabled: false,
  readOnly: false,
  placeholder: '',
  size: 'md',
  min: 0,
  max: 0,
  invalid: false,
  required: false,
  id: '',
  name: '',
  ariaLabel: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UCascader', rawProps);
const slots = useSlots();
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UCascader');
const { locale } = useUiloLocale();

const rootEl = ref<HTMLElement | null>(null);
const popoverRef = ref<PopoverExpose | null>(null);
const drawerRef = ref<DrawerExpose | null>(null);
const panelId = useId('u-cascader-panel');
const searchEl = ref<HTMLInputElement | null>(null);

const open = ref(false);
const query = ref('');
const activePath = ref<CascaderNormalizedOption[]>([]);
const focusLevel = ref(0);
const focusIndex = ref(-1);
const innerValue = ref<CascaderValue | CascaderValue[]>(props.multiple ? [] : '');
const draftValues = ref<CascaderValue[]>([]);
const resolvedFieldNames = computed(() => resolveCascaderFieldNames(props.fieldNames));
const lazyChildren = ref(new Map<string, CascaderOption[]>());
const loadingKeys = ref(new Set<string>());
const normalizedOptions = computed(() =>
  normalizeCascaderOptions(props.options, resolvedFieldNames.value, lazyChildren.value),
);

const { isSheet, sheetOpen, popoverOpen } = useMobileDrawer({
  open: () => open.value,
  mode: () => props.mobileMode,
});
const isLocked = computed(() => props.disabled || props.readOnly);
const panelTitle = computed(() => props.placeholder || props.ariaLabel);
const accessibleName = computed(() => props.ariaLabel || props.placeholder || undefined);
const currentValue = computed<CascaderValue | CascaderValue[]>(() =>
  props.modelValue === undefined ? innerValue.value : props.modelValue,
);
const values = computed<CascaderValue[]>(() => {
  const value = currentValue.value;
  if (Array.isArray(value)) return value;
  if (value === undefined || value === null || value === '') return [];
  return [value];
});
const activeValues = computed<CascaderValue[]>(() =>
  props.multiple && isSheet.value && props.needConfirm && open.value
    ? draftValues.value
    : values.value,
);
const flatInfos = computed(() => flattenCascaderOptions(normalizedOptions.value));
const infoMap = computed(() => new Map(flatInfos.value.map((info) => [info.key, info] as const)));

const buildItems = (list: CascaderValue[]): CascaderItem[] =>
  list.map((value) => {
    const info = findCascaderInfo(flatInfos.value, value);
    return {
      value,
      key: `${typeof value}:${String(value)}`,
      label: info ? formatCascaderPath(info, props.showPath, props.separator) : String(value),
    };
  });
const selectedItems = computed(() => buildItems(values.value));
const activeItems = computed(() => buildItems(activeValues.value));
const tagLimit = computed(() => Math.max(0, props.maxCollapseTags));
const tagsExpanded = ref(false);
const visibleSelectedItems = computed(() =>
  props.multiple && props.collapseTags && !tagsExpanded.value
    ? selectedItems.value.slice(0, tagLimit.value)
    : selectedItems.value,
);
const collapsedTagCount = computed(() =>
  props.multiple && props.collapseTags
    ? Math.max(selectedItems.value.length - tagLimit.value, 0)
    : 0,
);
const collapsedTagTitle = computed(() =>
  selectedItems.value
    .slice(tagLimit.value)
    .map((item) => item.label)
    .join(props.separator),
);
const sheetTagItems = computed(() =>
  props.multiple && props.collapseTags && !tagsExpanded.value
    ? activeItems.value.slice(0, tagLimit.value)
    : activeItems.value,
);
const sheetCollapsedTagCount = computed(() =>
  props.multiple && props.collapseTags ? Math.max(activeItems.value.length - tagLimit.value, 0) : 0,
);
const sheetCollapsedTagTitle = computed(() =>
  activeItems.value
    .slice(tagLimit.value)
    .map((item) => item.label)
    .join(props.separator),
);
const toggleTags = (): void => {
  tagsExpanded.value = !tagsExpanded.value;
};

const searchResults = computed(() => {
  const keyword = query.value.trim();
  if (!keyword) return [];
  const matcher = props.filterMethod;
  return matcher
    ? flatInfos.value.filter((info) => matcher(query.value, info.option, info.path))
    : filterCascaderInfos(flatInfos.value, query.value);
});

const columns = computed<CascaderNormalizedOption[][]>(() => {
  if (query.value.trim()) return [];
  const result: CascaderNormalizedOption[][] = [normalizedOptions.value];
  let nodes = normalizedOptions.value;
  for (const active of activePath.value) {
    const node = nodes.find((item) => sameCascaderValue(item.value, active.value));
    if (!node?.children?.length) break;
    result.push(node.children);
    nodes = node.children;
  }
  return result;
});

const navColumns = computed<CascaderNavItem[][]>(() => {
  if (query.value.trim()) {
    return [
      searchResults.value.map((info, index) => ({
        option: info.option,
        info,
        level: info.level,
        column: 0,
        index,
      })),
    ];
  }
  return columns.value.map((options, level) =>
    options.map((option, index) => {
      const path = [...activePath.value.slice(0, level), option];
      const key = cascaderPathKey(path);
      return {
        option,
        info: infoMap.value.get(key) ?? { option, level, path, key },
        level,
        column: level,
        index,
      };
    }),
  );
});

const focusedItem = computed<CascaderNavItem | undefined>(
  () => navColumns.value[focusLevel.value]?.[focusIndex.value],
);
const sheetItems = computed<CascaderNavItem[]>(
  () => navColumns.value[navColumns.value.length - 1] ?? [],
);
const panelWidth = computed(() => {
  const count = Math.max(columns.value.length, 1);
  const width = query.value.trim()
    ? 'calc(392 * var(--uilo-unit))'
    : `calc(${count} * 184 * var(--uilo-unit) + 34 * var(--uilo-unit) + ${Math.max(count - 1, 0)} * var(--uilo-unit))`;
  return `min(${width}, calc(960 * var(--uilo-unit)))`;
});

const drillTo = (index: number): void => {
  activePath.value = activePath.value.slice(0, index);
  focusLevel.value = Math.max(activePath.value.length, 0);
  focusIndex.value = -1;
};
const maxReached = computed(
  () => props.multiple && props.max > 0 && activeValues.value.length >= props.max,
);
const canConfirm = computed(() => draftValues.value.length >= Math.max(props.min, 0));
const popoverTitleSlot = computed(() => props.subComponents?.popover?.slots?.title);
const drawerHeaderSlot = computed(() => props.subComponents?.drawer?.slots?.header);

const same = sameCascaderValue;

const isSelectedOption = (value: CascaderValue): boolean =>
  activeValues.value.some((item) => same(item, value));

const selectedPathKeys = computed(() => {
  const keys = new Set<string>();
  if (!props.multiple && open.value) {
    for (let index = 0; index < activePath.value.length; index += 1) {
      keys.add(cascaderPathKey(activePath.value.slice(0, index + 1)));
    }
    return keys;
  }
  for (const value of activeValues.value) {
    const info = findCascaderInfo(flatInfos.value, value);
    if (!info) continue;
    for (let index = 0; index < info.path.length; index += 1) {
      keys.add(cascaderPathKey(info.path.slice(0, index + 1)));
    }
  }
  return keys;
});

const sheetTabs = computed(() => {
  const tabs = activePath.value.map((parent, index) => ({
    key: `${String(parent.value)}:${index}`,
    label: parent.label,
    index,
    placeholder: false,
  }));
  if (navColumns.value.length > tabs.length) {
    tabs.push({
      key: 'placeholder',
      label: props.placeholder || locale.value.common.select,
      index: tabs.length,
      placeholder: true,
    });
  }
  return tabs;
});
const activeTabIndex = computed(() => Math.max(navColumns.value.length - 1, 0));

const isSelectedPath = (item: CascaderNavItem): boolean =>
  selectedPathKeys.value.has(item.info.key);

const isLazyBranch = (item: CascaderNavItem): boolean =>
  Boolean(props.lazy && props.loadData) &&
  !item.option.isLeaf &&
  !item.option.children?.length &&
  !lazyChildren.value.has(item.info.key);

const isNodeLoading = (item: CascaderNavItem): boolean => loadingKeys.value.has(item.info.key);

const loadChildren = async (item: CascaderNavItem): Promise<void> => {
  const loader = props.loadData;
  if (!loader || lazyChildren.value.has(item.info.key) || loadingKeys.value.has(item.info.key)) {
    return;
  }
  loadingKeys.value = new Set(loadingKeys.value).add(item.info.key);
  try {
    const children = await loader(item.option);
    lazyChildren.value = new Map(lazyChildren.value).set(item.info.key, children ?? []);
  } catch {
    // 加载失败时保持未加载状态，允许再次点击重试。
  } finally {
    const next = new Set(loadingKeys.value);
    next.delete(item.info.key);
    loadingKeys.value = next;
  }
};

const isOptionDisabled = (option: CascaderNormalizedOption): boolean => {
  if (option.disabled) return true;
  return Boolean(!option.children?.length && maxReached.value && !isSelectedOption(option.value));
};

const isCurrentAt = (option: CascaderNormalizedOption, level: number): boolean => {
  const active = activePath.value[level];
  return Boolean(active && same(active.value, option.value));
};

const isExpandedAt = (item: CascaderNavItem): boolean =>
  Boolean(item.option.children?.length) && isCurrentAt(item.option, item.level);

const isFocusedItem = (item: CascaderNavItem): boolean =>
  item.column === focusLevel.value && item.index === focusIndex.value;

const optionScope = (item: CascaderNavItem) => ({
  option: item.option,
  level: item.level,
  selected: isSelectedOption(item.option.value),
  expanded: isExpandedAt(item),
  active: isCurrentAt(item.option, item.level),
  path: item.info.path,
});

const labelParts = (item: CascaderNavItem): CascaderTextPart[] =>
  splitCascaderMatches(item.option.label, query.value);
const pathParts = (item: CascaderNavItem): CascaderTextPart[] =>
  splitCascaderMatches(formatCascaderParentPath(item.info, props.separator), query.value);

const optionId = (column: number, index: number): string => `${panelId}-${column}-${index}`;

const firstEnabledIndex = (items: CascaderNavItem[]): number =>
  items.findIndex((item) => !isOptionDisabled(item.option));

const lastEnabledIndex = (items: CascaderNavItem[]): number => {
  for (let index = items.length - 1; index >= 0; index -= 1) {
    const item = items[index];
    if (item && !isOptionDisabled(item.option)) return index;
  }
  return -1;
};

const emitValue = (value: CascaderValue | CascaderValue[]): void => {
  emit('update:modelValue', value);
  emit('change', value);
};

const setValue = (value: CascaderValue | CascaderValue[]): void => {
  if (props.modelValue === undefined) innerValue.value = value;
  emitValue(value);
};

const setQuery = (value: string): void => {
  query.value = value;
  focusLevel.value = 0;
  focusIndex.value = -1;
  emit('search', value);
};

const focusAt = (level: number, index: number): void => {
  focusLevel.value = level;
  focusIndex.value = index;
  void nextTick(() => {
    document.getElementById(optionId(level, index))?.focus();
  });
};

const focusFirstChild = (level: number): void => {
  void nextTick(() => {
    const targetLevel = level + 1;
    const items = navColumns.value[targetLevel] ?? [];
    const index = firstEnabledIndex(items);
    if (index >= 0) focusAt(targetLevel, index);
  });
};

const resolveInitialPosition = (edge: 'first' | 'last'): { level: number; index: number } => {
  const info = values.value
    .map((value) => findCascaderInfo(flatInfos.value, value))
    .find((item): item is CascaderOptionInfo => Boolean(item));
  if (!info) {
    const items = navColumns.value[0] ?? [];
    return {
      level: 0,
      index: edge === 'last' ? lastEnabledIndex(items) : firstEnabledIndex(items),
    };
  }
  const level = Math.min(info.level, Math.max(columns.value.length - 1, 0));
  const items = navColumns.value[level] ?? [];
  const selected = items.findIndex((item) => isSelectedOption(item.option.value));
  return { level, index: selected >= 0 ? selected : firstEnabledIndex(items) };
};

const setOpen = (value: boolean): void => {
  if (open.value === value) return;
  open.value = value;
  emit('visibleChange', value);
};

const onFocus = (): void => emit('focus');
const onBlur = (event: FocusEvent): void => emit('blur', event);

const openPanel = (fromKeyboard = false, edge: 'first' | 'last' = 'first'): void => {
  if (isLocked.value || open.value) return;
  if (props.multiple) draftValues.value = [...values.value];
  const info = values.value
    .map((value) => findCascaderInfo(flatInfos.value, value))
    .find((item): item is CascaderOptionInfo => Boolean(item));
  activePath.value = info?.path ?? [];
  const position = resolveInitialPosition(edge);
  focusLevel.value = position.level;
  focusIndex.value = position.index;
  setOpen(true);
  if (fromKeyboard) {
    void nextTick(() => {
      if (focusIndex.value >= 0) focusAt(focusLevel.value, focusIndex.value);
    });
  }
};

const close = (returnFocus = true): void => {
  const shouldReturn = open.value && returnFocus;
  setOpen(false);
  query.value = '';
  activePath.value = [];
  focusLevel.value = 0;
  focusIndex.value = -1;
  draftValues.value = [];
  if (shouldReturn) {
    void nextTick(() => rootEl.value?.focus());
  }
};

const toggle = (): void => {
  if (isLocked.value) return;
  if (open.value) close(false);
  else openPanel(false);
};

const setActive = (item: CascaderNavItem): void => {
  activePath.value = item.info.path;
  const level = Math.min(item.level, Math.max(columns.value.length - 1, 0));
  const items = navColumns.value[level] ?? [];
  focusLevel.value = level;
  focusIndex.value = items.findIndex((entry) => same(entry.option.value, item.option.value));
};

const expandLazyOption = async (item: CascaderNavItem, fromKeyboard: boolean): Promise<void> => {
  const wasSearching = Boolean(query.value.trim());
  if (wasSearching) setQuery('');
  setActive(item);
  emit(
    'expand',
    item.info.path.map((option) => option.value),
    item.option,
  );
  await loadChildren(item);
  if (fromKeyboard) focusFirstChild(item.level);
};

const onOptionHover = (item: CascaderNavItem): void => {
  if (props.expandTrigger !== 'hover' || isSheet.value || isLocked.value) return;
  if (query.value.trim() || isOptionDisabled(item.option)) return;
  if (isCurrentAt(item.option, item.level)) return;
  if (isLazyBranch(item)) {
    void expandLazyOption(item, false);
    return;
  }
  if (!item.option.children?.length) return;
  setActive(item);
  emit(
    'expand',
    item.info.path.map((option) => option.value),
    item.option,
  );
};

const toggleValue = (value: CascaderValue): void => {
  const current = activeValues.value;
  const exists = current.some((item) => same(item, value));
  let next = current;
  if (exists) {
    next = current.filter((item) => !same(item, value));
  } else {
    if (maxReached.value) return;
    const info = findCascaderInfo(flatInfos.value, value);
    next = info
      ? applyCascaderCheckedStrategy(current, info, props.showCheckedStrategy)
      : [...current, value];
  }
  if (isSheet.value && props.needConfirm && open.value) {
    draftValues.value = next;
    return;
  }
  setValue(next);
};

const activateOption = (item: CascaderNavItem, fromKeyboard = false): void => {
  if (isOptionDisabled(item.option)) return;
  if (isLazyBranch(item)) {
    void expandLazyOption(item, fromKeyboard);
    return;
  }
  const hasChildren = Boolean(item.option.children?.length);
  const wasSearching = Boolean(query.value.trim());
  if (wasSearching) setQuery('');
  setActive(item);
  if (wasSearching) {
    void nextTick(() => {
      if (!open.value || focusIndex.value < 0) return;
      focusAt(focusLevel.value, focusIndex.value);
    });
  }
  if (hasChildren) {
    emit(
      'expand',
      item.info.path.map((option) => option.value),
      item.option,
    );
    if (props.changeOnSelect) {
      if (props.multiple) toggleValue(item.option.value);
      else {
        setValue(item.option.value);
        close(true);
        return;
      }
    }
    if (fromKeyboard) focusFirstChild(item.level);
    return;
  }
  if (props.multiple) {
    toggleValue(item.option.value);
    return;
  }
  setValue(item.option.value);
  close(true);
};

const moveFocus = (delta: number): void => {
  const items = navColumns.value[focusLevel.value] ?? [];
  if (!items.length) return;
  const enabled = items
    .map((item, index) => (isOptionDisabled(item.option) ? -1 : index))
    .filter((index) => index >= 0);
  if (!enabled.length) return;
  const current = enabled.indexOf(focusIndex.value);
  const next =
    current === -1
      ? enabled[delta > 0 ? 0 : enabled.length - 1]
      : enabled[(current + delta + enabled.length) % enabled.length];
  if (next !== undefined) focusAt(focusLevel.value, next);
};

const moveEdge = (last: boolean): void => {
  const items = navColumns.value[focusLevel.value] ?? [];
  const index = last ? lastEnabledIndex(items) : firstEnabledIndex(items);
  if (index >= 0) focusAt(focusLevel.value, index);
};

const focusParent = (): void => {
  if (focusLevel.value <= 0) return;
  const level = focusLevel.value - 1;
  const parent = activePath.value[level];
  if (!parent) return;
  const items = navColumns.value[level] ?? [];
  const index = items.findIndex((item) => same(item.option.value, parent.value));
  if (index >= 0) focusAt(level, index);
};

const expandFocused = (event: KeyboardEvent, item?: CascaderNavItem): void => {
  if (!item || !item.option.children?.length || query.value.trim()) return;
  event.preventDefault();
  activateOption(item, true);
};

const focusParentFromKey = (event: KeyboardEvent): void => {
  if (query.value.trim()) return;
  event.preventDefault();
  focusParent();
};

const activateFocused = (event: KeyboardEvent, item?: CascaderNavItem): void => {
  if (!item) return;
  event.preventDefault();
  activateOption(item, true);
};

const handleNavigationKey = (event: KeyboardEvent, item?: CascaderNavItem): void => {
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault();
      moveFocus(1);
      break;
    case 'ArrowUp':
      event.preventDefault();
      moveFocus(-1);
      break;
    case 'Home':
      event.preventDefault();
      moveEdge(false);
      break;
    case 'End':
      event.preventDefault();
      moveEdge(true);
      break;
    case 'ArrowRight':
      expandFocused(event, item);
      break;
    case 'ArrowLeft':
      focusParentFromKey(event);
      break;
    case 'Enter':
    case ' ':
      activateFocused(event, item);
      break;
    default:
      break;
  }
};

const onPanelKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Tab') {
    if (!isSheet.value) close(false);
    return;
  }
  if (event.target === searchEl.value) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    if (query.value.trim()) setQuery('');
    else close(true);
    return;
  }
  handleNavigationKey(event, focusedItem.value);
};

const onSearchKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    if (query.value.trim()) setQuery('');
    else close(true);
    return;
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    event.stopPropagation();
    const items = navColumns.value[0] ?? [];
    const index = firstEnabledIndex(items);
    if (index >= 0) focusAt(0, index);
    return;
  }
  if (event.key === 'Enter') {
    if (!query.value.trim()) return;
    const first = (navColumns.value[0] ?? []).find((item) => !isOptionDisabled(item.option));
    if (!first) return;
    event.preventDefault();
    event.stopPropagation();
    activateOption(first, true);
  }
};

const onTriggerKeydown = (event: KeyboardEvent): void => {
  if (props.disabled) return;
  if (!open.value) {
    if (props.readOnly) return;
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
      event.preventDefault();
      openPanel(true);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      openPanel(true, 'last');
    }
    return;
  }
  onPanelKeydown(event);
};

const onSearchInput = (event: Event): void => {
  setQuery((event.target as HTMLInputElement).value);
  void nextTick(() => {
    if (open.value) searchEl.value?.focus();
  });
};

const onOptionFocus = (item: CascaderNavItem): void => {
  focusLevel.value = item.column;
  focusIndex.value = item.index;
};

const removeTagValue = (value: CascaderValue): void => {
  if (isLocked.value) return;
  setValue(values.value.filter((item) => !same(item, value)));
  emit('removeTag', value);
  void nextTick(() => rootEl.value?.focus());
};

const removeDraftValue = (value: CascaderValue): void => {
  if (isLocked.value) return;
  draftValues.value = draftValues.value.filter((item) => !same(item, value));
  emit('removeTag', value);
};

const clear = (): void => {
  if (isLocked.value) return;
  if (props.multiple) {
    if (isSheet.value && props.needConfirm && open.value) draftValues.value = [];
    else setValue([]);
  } else {
    setValue('');
  }
  void nextTick(() => rootEl.value?.focus());
};

const confirm = (): void => {
  if (!canConfirm.value) return;
  setValue([...draftValues.value]);
  close(true);
};

const cancel = (): void => {
  close(true);
};

const onDrawerVisible = (value: boolean): void => {
  if (!value && open.value) close(true);
};

const onPopoverVisible = (value: boolean): void => {
  if (!value && open.value) close(false);
  else if (value && !open.value) openPanel(false);
};

const popoverProps = computed<Partial<PopoverProps>>(() =>
  mergeSubProps(props.subComponents?.popover?.props ?? {}, {
    open: popoverOpen.value,
    trigger: 'click',
    label: panelTitle.value,
    panelStyle: { width: panelWidth.value, maxWidth: 'calc(100vw - var(--uilo-space-4))' },
  }),
);
const popoverEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popover?.events, {
    'update:open': onPopoverVisible,
  }),
);
const drawerProps = computed<MobileDrawerProps>(
  () =>
    mergeSubProps(props.subComponents?.drawer?.props ?? {}, {
      open: sheetOpen.value,
      title: panelTitle.value,
      label: panelTitle.value,
    }) as MobileDrawerProps,
);
const drawerEvents = computed(() =>
  mergeSubEvents(props.subComponents?.drawer?.events, {
    'update:open': onDrawerVisible,
  }),
);
const tagProps = computed<Partial<TagProps>>(() =>
  mergeSubProps(props.subComponents?.tag?.props ?? {}, {
    size: isSheet.value ? 'md' : 'sm',
    closable: !isLocked.value,
  }),
);
const tagEvents = computed(() =>
  mergeSubEvents(props.subComponents?.tag?.events, {
    close: () => undefined,
  }),
);

watch([() => props.options, resolvedFieldNames], () => {
  lazyChildren.value = new Map();
  loadingKeys.value = new Set();
});

watch(
  [focusLevel, focusIndex],
  () => {
    if (!open.value || focusIndex.value < 0) return;
    void nextTick(() => {
      document
        .getElementById(optionId(focusLevel.value, focusIndex.value))
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  },
  { flush: 'post' },
);

const focus = (): void => rootEl.value?.focus();

defineExpose({
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return { popover: popoverRef.value, drawer: drawerRef.value };
  },
  focus,
  open: () => openPanel(false),
  close: () => close(true),
  clear,
});
</script>

<template>
  <div class="u-cascader__host">
    <UPopover ref="popoverRef" v-bind="popoverProps" v-on="popoverEvents">
      <div
        :id="id || undefined"
        ref="rootEl"
        class="u-cascader"
        :class="[
          `u-cascader--${resolvedSize}`,
          {
            'is-disabled': disabled,
            'is-read-only': readOnly,
            'is-invalid': invalid,
            'is-open': open,
            'is-multiple': multiple,
          },
        ]"
        :tabindex="disabled ? undefined : 0"
        role="combobox"
        :aria-expanded="open"
        :aria-controls="panelId"
        aria-haspopup="tree"
        :aria-label="accessibleName"
        :aria-labelledby="ariaLabelledby || undefined"
        :aria-describedby="ariaDescribedby || undefined"
        :aria-invalid="invalid ? 'true' : undefined"
        :aria-required="required ? 'true' : undefined"
        :aria-readonly="readOnly ? 'true' : undefined"
        :aria-disabled="disabled ? 'true' : undefined"
        @click.stop="toggle"
        @keydown="onTriggerKeydown"
        @focus="onFocus"
        @blur="onBlur"
      >
        <span v-if="slots.prefix" class="u-cascader__prefix"><slot name="prefix" /></span>
        <span v-if="multiple" class="u-cascader__values">
          <UTag
            v-for="item in visibleSelectedItems"
            :key="item.key"
            v-bind="tagProps"
            v-on="tagEvents"
            @close="removeTagValue(item.value)"
          >
            {{ item.label }}
          </UTag>
          <UTag
            v-if="collapsedTagCount > 0"
            v-bind="tagProps"
            class="u-cascader__collapsed"
            :class="{ 'is-expanded': tagsExpanded }"
            clickable
            :closable="false"
            :title="tagsExpanded ? locale.common.collapse : collapsedTagTitle"
            :aria-expanded="tagsExpanded"
            :aria-label="
              tagsExpanded
                ? locale.common.collapse
                : locale.common.moreItems.replace('{count}', String(collapsedTagCount))
            "
            @click.stop="toggleTags"
          >
            {{ tagsExpanded ? locale.common.collapse : `+${collapsedTagCount}` }}
          </UTag>
          <span v-if="!selectedItems.length" class="u-cascader__placeholder">{{
            placeholder
          }}</span>
        </span>
        <span v-else class="u-cascader__value" :class="{ 'is-placeholder': !selectedItems.length }">
          {{ selectedItems[0]?.label || placeholder }}
        </span>
        <span v-if="slots.suffix" class="u-cascader__suffix"><slot name="suffix" /></span>
        <button
          v-if="clearable && selectedItems.length && !isLocked"
          type="button"
          class="u-cascader__clear"
          :aria-label="locale.common.clear"
          @click.stop="clear"
        >
          ×
        </button>
        <span class="u-cascader__arrow" aria-hidden="true" />
        <template v-if="name">
          <input
            v-for="value in values"
            :key="`${typeof value}:${String(value)}`"
            type="hidden"
            :name="name"
            :value="value"
          />
          <input v-if="!values.length" type="hidden" :name="name" :value="''" />
        </template>
      </div>

      <template #content>
        <div
          :id="panelId"
          class="u-cascader__panel"
          :aria-busy="loading ? 'true' : undefined"
          @keydown="onPanelKeydown"
        >
          <input
            v-if="searchable"
            ref="searchEl"
            class="u-cascader__search"
            type="search"
            :value="query"
            :placeholder="locale.common.search"
            :aria-label="accessibleName"
            autocomplete="off"
            spellcheck="false"
            @input="onSearchInput"
            @keydown="onSearchKeydown"
          />
          <div v-if="loading" class="u-cascader__skeleton" aria-hidden="true">
            <span v-for="row in 6" :key="row" class="u-cascader__skeleton-row" />
          </div>
          <div v-else-if="query.trim()" class="u-cascader__results" role="listbox">
            <button
              v-for="item in navColumns[0]"
              :id="optionId(item.column, item.index)"
              :key="`${item.info.key}:${item.index}`"
              type="button"
              class="u-cascader__option u-cascader__result"
              :class="{
                'is-active': isFocusedItem(item),
                'is-selected': isSelectedOption(item.option.value),
                'is-selected-path': isSelectedPath(item),
                'is-expanded': isExpandedAt(item),
                'is-disabled': isOptionDisabled(item.option),
              }"
              role="option"
              :aria-selected="isSelectedOption(item.option.value)"
              :aria-disabled="isOptionDisabled(item.option) ? 'true' : undefined"
              :disabled="isOptionDisabled(item.option)"
              :tabindex="isFocusedItem(item) ? 0 : -1"
              @click="activateOption(item)"
              @focus="onOptionFocus(item)"
            >
              <slot name="option" v-bind="optionScope(item)">
                <span class="u-cascader__option-body">
                  <span class="u-cascader__option-label">
                    <template v-for="(part, partIndex) in labelParts(item)" :key="partIndex">
                      <strong v-if="part.matched" class="u-cascader__match">{{ part.text }}</strong>
                      <template v-else>{{ part.text }}</template>
                    </template>
                  </span>
                  <span
                    v-if="formatCascaderParentPath(item.info, props.separator)"
                    class="u-cascader__option-path"
                  >
                    <template v-for="(part, partIndex) in pathParts(item)" :key="partIndex">
                      <strong v-if="part.matched" class="u-cascader__match">{{ part.text }}</strong>
                      <template v-else>{{ part.text }}</template>
                    </template>
                  </span>
                </span>
              </slot>
              <span
                v-if="isSelectedOption(item.option.value)"
                class="u-cascader__check"
                aria-hidden="true"
                >✓</span
              >
            </button>
            <div v-if="!navColumns[0]?.length" class="u-cascader__empty">
              <slot name="empty">{{ locale.common.empty }}</slot>
            </div>
          </div>
          <div v-else-if="!normalizedOptions.length" class="u-cascader__empty">
            <slot name="empty">{{ locale.common.empty }}</slot>
          </div>
          <div v-else class="u-cascader__columns" role="tree">
            <div
              v-for="(column, level) in navColumns"
              :key="level"
              class="u-cascader__column"
              role="group"
            >
              <button
                v-for="item in column"
                :id="optionId(item.column, item.index)"
                :key="`${item.info.key}:${item.index}`"
                type="button"
                class="u-cascader__option"
                :class="{
                  'is-active': isFocusedItem(item),
                  'is-selected': isSelectedOption(item.option.value),
                  'is-selected-path': isSelectedPath(item),
                  'is-expanded': isExpandedAt(item),
                  'is-disabled': isOptionDisabled(item.option),
                }"
                role="treeitem"
                :aria-level="item.level + 1"
                :aria-selected="isSelectedOption(item.option.value)"
                :aria-expanded="item.option.children?.length ? isExpandedAt(item) : undefined"
                :aria-disabled="isOptionDisabled(item.option) ? 'true' : undefined"
                :disabled="isOptionDisabled(item.option)"
                :tabindex="isFocusedItem(item) ? 0 : -1"
                @click="activateOption(item)"
                @focus="onOptionFocus(item)"
                @mouseenter="onOptionHover(item)"
              >
                <slot name="option" v-bind="optionScope(item)">
                  <span class="u-cascader__option-label">
                    <template v-for="(part, partIndex) in labelParts(item)" :key="partIndex">
                      <strong v-if="part.matched" class="u-cascader__match">{{ part.text }}</strong>
                      <template v-else>{{ part.text }}</template>
                    </template>
                  </span>
                </slot>
                <span
                  v-if="isSelectedOption(item.option.value)"
                  class="u-cascader__check"
                  aria-hidden="true"
                  >✓</span
                >
                <span
                  v-if="isNodeLoading(item)"
                  class="u-cascader__node-loading"
                  aria-hidden="true"
                />
                <span
                  v-else-if="item.option.children?.length || isLazyBranch(item)"
                  class="u-cascader__chevron"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </template>

      <template v-if="$slots['sub-component-popover-title'] || popoverTitleSlot" #title>
        <slot name="sub-component-popover-title">
          <component :is="popoverTitleSlot" />
        </slot>
      </template>
    </UPopover>

    <UDrawerMobile v-if="isSheet" ref="drawerRef" v-bind="drawerProps" v-on="drawerEvents">
      <div
        :id="panelId"
        class="u-cascader__panel u-cascader__panel--sheet"
        :aria-busy="loading ? 'true' : undefined"
        @keydown="onPanelKeydown"
      >
        <input
          v-if="searchable"
          ref="searchEl"
          class="u-cascader__search"
          type="search"
          :value="query"
          :placeholder="locale.common.search"
          :aria-label="accessibleName"
          autocomplete="off"
          spellcheck="false"
          @input="onSearchInput"
          @keydown="onSearchKeydown"
        />
        <div v-if="multiple && activeItems.length" class="u-cascader__sheet-tags">
          <UTag
            v-for="item in sheetTagItems"
            :key="item.key"
            v-bind="tagProps"
            v-on="tagEvents"
            @close="removeDraftValue(item.value)"
          >
            {{ item.label }}
          </UTag>
          <UTag
            v-if="sheetCollapsedTagCount > 0"
            v-bind="tagProps"
            class="u-cascader__collapsed"
            :class="{ 'is-expanded': tagsExpanded }"
            clickable
            :closable="false"
            :title="tagsExpanded ? locale.common.collapse : sheetCollapsedTagTitle"
            :aria-expanded="tagsExpanded"
            :aria-label="
              tagsExpanded
                ? locale.common.collapse
                : locale.common.moreItems.replace('{count}', String(sheetCollapsedTagCount))
            "
            @click.stop="toggleTags"
          >
            {{ tagsExpanded ? locale.common.collapse : `+${sheetCollapsedTagCount}` }}
          </UTag>
        </div>
        <div
          v-if="loading"
          class="u-cascader__skeleton u-cascader__skeleton--sheet"
          aria-hidden="true"
        >
          <span v-for="row in 6" :key="row" class="u-cascader__skeleton-row" />
        </div>
        <div v-else-if="query.trim()" class="u-cascader__results" role="listbox">
          <button
            v-for="item in navColumns[0]"
            :id="optionId(item.column, item.index)"
            :key="`${item.info.key}:${item.index}`"
            type="button"
            class="u-cascader__option u-cascader__result"
            :class="{
              'is-active': isFocusedItem(item),
              'is-selected': isSelectedOption(item.option.value),
              'is-selected-path': isSelectedPath(item),
              'is-expanded': isExpandedAt(item),
              'is-disabled': isOptionDisabled(item.option),
            }"
            role="option"
            :aria-selected="isSelectedOption(item.option.value)"
            :aria-disabled="isOptionDisabled(item.option) ? 'true' : undefined"
            :disabled="isOptionDisabled(item.option)"
            :tabindex="isFocusedItem(item) ? 0 : -1"
            @click="activateOption(item)"
            @focus="onOptionFocus(item)"
          >
            <slot name="option" v-bind="optionScope(item)">
              <span class="u-cascader__option-body">
                <span class="u-cascader__option-label">
                  <template v-for="(part, partIndex) in labelParts(item)" :key="partIndex">
                    <strong v-if="part.matched" class="u-cascader__match">{{ part.text }}</strong>
                    <template v-else>{{ part.text }}</template>
                  </template>
                </span>
                <span
                  v-if="formatCascaderParentPath(item.info, props.separator)"
                  class="u-cascader__option-path"
                >
                  <template v-for="(part, partIndex) in pathParts(item)" :key="partIndex">
                    <strong v-if="part.matched" class="u-cascader__match">{{ part.text }}</strong>
                    <template v-else>{{ part.text }}</template>
                  </template>
                </span>
              </span>
            </slot>
            <span
              v-if="isSelectedOption(item.option.value)"
              class="u-cascader__check"
              aria-hidden="true"
              >✓</span
            >
          </button>
          <div v-if="!navColumns[0]?.length" class="u-cascader__empty">
            <slot name="empty">{{ locale.common.empty }}</slot>
          </div>
        </div>
        <div v-else-if="!normalizedOptions.length" class="u-cascader__empty">
          <slot name="empty">{{ locale.common.empty }}</slot>
        </div>
        <div v-else class="u-cascader__drill" role="tree">
          <div class="u-cascader__drill-path">
            <div
              class="u-cascader__tabs"
              role="tablist"
              :aria-label="accessibleName"
              data-uilo-mobile-only
            >
              <button
                v-for="tab in sheetTabs"
                :key="tab.key"
                type="button"
                role="tab"
                class="u-cascader__drill-crumb"
                :class="{ 'is-placeholder': tab.placeholder }"
                :aria-selected="tab.index === activeTabIndex"
                @click="drillTo(tab.index)"
              >
                {{ tab.label }}
              </button>
            </div>
          </div>
          <div class="u-cascader__column u-cascader__column--sheet" role="group">
            <button
              v-for="item in sheetItems"
              :id="optionId(item.column, item.index)"
              :key="`${item.info.key}:${item.index}`"
              type="button"
              class="u-cascader__option"
              :class="{
                'is-active': isFocusedItem(item),
                'is-selected': isSelectedOption(item.option.value),
                'is-selected-path': isSelectedPath(item),
                'is-expanded': isExpandedAt(item),
                'is-disabled': isOptionDisabled(item.option),
              }"
              role="treeitem"
              :aria-level="item.level + 1"
              :aria-selected="isSelectedOption(item.option.value)"
              :aria-expanded="item.option.children?.length ? isExpandedAt(item) : undefined"
              :aria-disabled="isOptionDisabled(item.option) ? 'true' : undefined"
              :disabled="isOptionDisabled(item.option)"
              :tabindex="isFocusedItem(item) ? 0 : -1"
              @click="activateOption(item)"
              @focus="onOptionFocus(item)"
            >
              <slot name="option" v-bind="optionScope(item)">
                <span class="u-cascader__option-label">{{ item.option.label }}</span>
              </slot>
              <span
                v-if="isSelectedOption(item.option.value)"
                class="u-cascader__check"
                aria-hidden="true"
                >✓</span
              >
              <span
                v-if="item.option.children?.length"
                class="u-cascader__chevron"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      <template v-if="$slots['sub-component-drawer-header'] || drawerHeaderSlot" #header>
        <slot name="sub-component-drawer-header">
          <component :is="drawerHeaderSlot" />
        </slot>
      </template>

      <template v-if="needConfirm || multiple" #footer>
        <UDrawerActions
          :show-confirm="needConfirm && multiple"
          :confirm-disabled="!canConfirm"
          @cancel="cancel"
          @confirm="confirm"
        />
      </template>
    </UDrawerMobile>
  </div>
</template>

<style scoped>
.u-cascader__host {
  display: block;
  width: 100%;
  min-width: 0;
}

.u-cascader__host :deep(.u-popover__trigger) {
  display: flex;
  width: 100%;
}

.u-cascader {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  width: 100%;
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  transition:
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    background var(--uilo-duration-fast) var(--uilo-ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .u-cascader:hover:not(.is-disabled) {
    border-color: var(--uilo-color-border-strong);
  }
}

.u-cascader.is-open {
  border-color: var(--uilo-color-border-strong);
}

.u-cascader.is-invalid {
  border-color: var(--uilo-color-state-danger);
}

.u-cascader.is-disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-cascader.is-read-only {
  cursor: default;
}

.u-cascader--sm {
  min-height: max(var(--uilo-control-height-sm), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-input-sm);
}

.u-cascader--md {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  font-size: var(--uilo-font-size-input-md);
}

.u-cascader--lg {
  min-height: max(var(--uilo-control-height-lg), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
  font-size: var(--uilo-font-size-input-lg);
}

.u-cascader__values {
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-cascader.is-multiple {
  align-items: flex-start;
  padding-block: var(--uilo-space-2);
}

.u-cascader.is-multiple .u-cascader__values {
  align-items: flex-start;
  gap: var(--uilo-space-2);
}

.u-cascader.is-multiple .u-cascader__prefix,
.u-cascader.is-multiple .u-cascader__suffix,
.u-cascader.is-multiple .u-cascader__clear,
.u-cascader.is-multiple .u-cascader__arrow {
  align-self: center;
}

.u-cascader__values :deep(.u-tag) {
  max-width: 100%;
}

.u-cascader__values :deep(.u-tag__label) {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-cascader__collapsed {
  flex-shrink: 0;
  order: 1;
}

.u-cascader__collapsed.is-expanded {
  order: -1;
}

.u-cascader__value {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-cascader__value.is-placeholder,
.u-cascader__placeholder {
  color: var(--uilo-color-text-muted);
}

.u-cascader__prefix,
.u-cascader__suffix {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  color: var(--uilo-color-text-muted);
}

.u-cascader__clear {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: max(var(--uilo-size-16), var(--uilo-control-height-touch-min));
  height: max(var(--uilo-size-16), var(--uilo-control-height-touch-min));
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-none);
}

.u-cascader__arrow {
  flex-shrink: 0;
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  border-right: var(--uilo-border-width-medium) solid var(--uilo-color-text-muted);
  border-bottom: var(--uilo-border-width-medium) solid var(--uilo-color-text-muted);
  transform: translateY(calc(-1 * var(--uilo-size-2))) rotate(45deg);
  transition: transform var(--uilo-duration-fast) var(--uilo-ease-out);
  pointer-events: none;
}

.u-cascader.is-open .u-cascader__arrow {
  transform: translateY(var(--uilo-pixel-offset)) rotate(225deg);
}

.u-cascader__panel {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
  width: 100%;
}

.u-cascader__panel--sheet {
  flex: 1;
  height: 100%;
  min-height: 0;
}

.u-cascader__skeleton {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  padding: var(--uilo-space-2);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.u-cascader__skeleton-row {
  height: var(--uilo-size-24);
  border-radius: var(--uilo-radius-sm);
  background-color: var(--uilo-color-bg-skeleton);
  background-image: var(--uilo-gradient-shimmer);
  background-size: 200% 100%;
  animation: u-cascader-shimmer calc(var(--uilo-duration-slow) * 6) ease-in-out infinite;
}

@keyframes u-cascader-shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-cascader__skeleton-row {
    animation: none;
  }
}

.u-cascader__skeleton--sheet {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.u-cascader__skeleton--sheet .u-cascader__skeleton-row {
  height: var(--uilo-control-height-touch-min);
  min-height: var(--uilo-size-44);
}

.u-cascader__search {
  box-sizing: border-box;
  width: 100%;
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid transparent;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  transition:
    background-color var(--uilo-duration-fast) var(--uilo-ease-out),
    border-color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-cascader__search::placeholder {
  color: var(--uilo-color-text-muted);
}

.u-cascader__search:focus-visible {
  border-color: var(--uilo-color-border-input);
  outline: none;
}

.u-cascader__columns,
.u-cascader__results {
  display: flex;
  box-sizing: border-box;
  max-width: 100%;
  max-height: min(48dvh, var(--uilo-size-320));
  border: 0;
  border-radius: var(--uilo-radius-md);
  background: transparent;
  overscroll-behavior: contain;
}

.u-cascader__columns {
  gap: 0;
  overflow: hidden;
}

.u-cascader__column {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: calc(176 * var(--uilo-unit));
  padding: var(--uilo-space-1);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.u-cascader__column + .u-cascader__column {
  border-inline-start: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}

.u-cascader__panel--sheet .u-cascader__columns,
.u-cascader__panel--sheet .u-cascader__results {
  flex: 1;
  min-height: 0;
  max-height: none;
}

.u-cascader__panel--sheet .u-cascader__column {
  max-height: 100%;
}

.u-cascader__drill {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}

.u-cascader__drill-path {
  display: flex;
  align-items: stretch;
  min-width: 0;
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}

.u-cascader__tabs {
  display: flex;
  flex: 1 1 auto;
  gap: 0;
  min-width: 0;
  overflow: auto hidden;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.u-cascader__tabs::-webkit-scrollbar {
  display: none;
}

.u-cascader__drill-crumb {
  position: relative;
  flex: 0 0 auto;
  min-height: max(var(--uilo-control-height-touch-min), var(--uilo-size-44));
  padding: 0 var(--uilo-space-4);
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-14);
  white-space: nowrap;
}

.u-cascader__drill-crumb[aria-selected='true'] {
  color: var(--uilo-color-action-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-cascader__drill-crumb[aria-selected='true']::after {
  position: absolute;
  right: var(--uilo-space-4);
  bottom: 0;
  left: var(--uilo-space-4);
  height: var(--uilo-border-width-strong);
  border-radius: var(--uilo-radius-sm) var(--uilo-radius-sm) 0 0;
  background: var(--uilo-color-action-primary);
  content: '';
}

.u-cascader__drill-crumb.is-placeholder {
  color: var(--uilo-color-text-muted);
}

.u-cascader__column--sheet {
  flex: 1 1 auto;
  width: 100%;
  max-height: min(60dvh, var(--uilo-size-480));
  overflow-y: auto;
  overscroll-behavior: contain;
}

.u-cascader__panel--sheet .u-cascader__option {
  min-height: var(--uilo-control-height-touch-min);
  font-size: var(--uilo-font-size-input-md);
}

.u-cascader__results {
  flex-direction: column;
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-1);
  overflow: hidden auto;
}

.u-cascader__result {
  min-height: var(--uilo-size-40);
  padding: var(--uilo-space-1) var(--uilo-space-2);
}

.u-cascader__option {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  width: 100%;
  min-height: max(var(--uilo-size-34), var(--uilo-control-height-touch-min));
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  text-align: start;
  transition:
    background-color var(--uilo-duration-fast) var(--uilo-ease-out),
    color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-cascader__option.is-active {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}

.u-cascader__option.is-expanded {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
  font-weight: var(--uilo-font-weight-semibold);
}

.u-cascader__drill-crumb.is-expanded {
  color: var(--uilo-color-action-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-cascader__option.is-selected-path {
  color: var(--uilo-color-action-subtle-fg);
  font-weight: var(--uilo-font-weight-semibold);
}

.u-cascader__option.is-selected {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
  font-weight: var(--uilo-font-weight-semibold);
}

.u-cascader__option.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-cascader__option-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.u-cascader__option-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-cascader__option-path {
  overflow: hidden;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-cascader__match {
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-semibold);
}

.u-cascader__check {
  flex-shrink: 0;
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.u-cascader__option.is-expanded .u-cascader__chevron {
  border-color: var(--uilo-color-action-primary);
}

.u-cascader__chevron {
  flex-shrink: 0;
  width: var(--uilo-size-6);
  height: var(--uilo-size-6);
  border-top: var(--uilo-border-width-medium) solid var(--uilo-color-text-muted);
  border-right: var(--uilo-border-width-medium) solid var(--uilo-color-text-muted);
  transform: rotate(45deg);
}

.u-cascader__node-loading {
  flex-shrink: 0;
  box-sizing: border-box;
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  border: var(--uilo-border-width-medium) solid var(--uilo-color-border-default);
  border-top-color: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  animation: u-cascader-spin calc(var(--uilo-duration-slow) * 4) linear infinite;
}

@keyframes u-cascader-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-cascader__node-loading {
    animation: none;
  }
}

.u-cascader__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: var(--uilo-space-6) var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  text-align: center;
}

.u-cascader__sheet-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-1);
  overscroll-behavior: contain;
}

.u-cascader__sheet-tags :deep(.u-tag) {
  max-width: 100%;
}

.u-cascader__sheet-tags :deep(.u-tag__label) {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (hover: hover) and (pointer: fine) {
  .u-cascader__clear:hover {
    background: var(--uilo-color-bg-subtle);
    color: var(--uilo-color-text-primary);
  }

  .u-cascader__option:not(.is-disabled, .is-selected, .is-expanded):hover {
    background: var(--uilo-color-bg-subtle);
    color: var(--uilo-color-text-primary);
  }
}

@media (pointer: coarse) {
  .u-cascader__option {
    min-height: var(--uilo-size-48);
    font-size: var(--uilo-font-size-16);
  }

  .u-cascader__option-path {
    font-size: var(--uilo-font-size-14);
  }

  .u-cascader__empty {
    font-size: var(--uilo-font-size-16);
  }

  .u-cascader__search {
    width: calc(100% - 2 * var(--uilo-space-4));
    min-height: var(--uilo-size-44);
    margin: var(--uilo-space-3) var(--uilo-space-4) var(--uilo-space-2);
    border-color: var(--uilo-color-border-input);
    border-radius: var(--uilo-radius-md);
    background: var(--uilo-color-bg-surface);
    font-size: var(--uilo-font-size-16);
  }

  .u-cascader__clear {
    font-size: var(--uilo-font-size-16);
  }

  .u-cascader__sheet-tags {
    padding-inline: var(--uilo-space-4);
  }

  .u-cascader__sheet-tags :deep(.u-tag) {
    height: var(--uilo-size-40);
    padding-inline: var(--uilo-space-3);
    font-size: var(--uilo-font-size-14);
  }

  .u-cascader__values :deep(.u-tag) {
    height: var(--uilo-size-32);
    padding-inline: var(--uilo-space-2);
    font-size: var(--uilo-font-size-14);
  }

  .u-cascader__sheet-tags :deep(.u-tag__label) {
    font-size: var(--uilo-font-size-14);
  }

  /* 触屏把 UTag 关闭按钮热区扩到 44px，不改变标签视觉尺寸 */
  .u-cascader :deep(.u-tag__close) {
    position: relative;
  }

  .u-cascader :deep(.u-tag__close)::after {
    position: absolute;
    inset: calc((var(--uilo-size-16) - var(--uilo-control-height-touch)) / 2);
    content: '';
  }
}

:global(html[data-uilo-touch] .u-cascader__option) {
  min-height: var(--uilo-size-48);
  font-size: var(--uilo-font-size-16);
}

:global(html[data-uilo-touch] .u-cascader__column) {
  width: calc(200 * var(--uilo-unit));
}

:global(html[data-uilo-touch] .u-cascader__option-path) {
  font-size: var(--uilo-font-size-14);
}

:global(html[data-uilo-touch] .u-cascader__empty) {
  font-size: var(--uilo-font-size-16);
}

:global(html[data-uilo-touch] :where(.u-cascader__panel--sheet) .u-cascader__search) {
  width: calc(100% - 2 * var(--uilo-space-4));
  margin: var(--uilo-space-3) var(--uilo-space-4) var(--uilo-space-2);
  border-color: var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

:global(html[data-uilo-touch] .u-cascader__clear) {
  font-size: var(--uilo-font-size-16);
}

:global(html[data-uilo-touch] .u-cascader__sheet-tags) {
  padding-inline: var(--uilo-space-4);
}

:global(html[data-uilo-touch] :where(.u-cascader__sheet-tags) .u-tag) {
  height: var(--uilo-size-40);
  padding-inline: var(--uilo-space-3);
  font-size: var(--uilo-font-size-14);
}

:global(html[data-uilo-touch] :where(.u-cascader__values) .u-tag) {
  height: var(--uilo-size-32);
  padding-inline: var(--uilo-space-2);
  font-size: var(--uilo-font-size-14);
}

:global(html[data-uilo-touch] :where(.u-cascader__sheet-tags) .u-tag__label) {
  font-size: var(--uilo-font-size-14);
}

:global(html[data-uilo-touch] .u-cascader__collapsed) {
  position: relative;
}

:global(html[data-uilo-touch] .u-cascader__collapsed::after) {
  position: absolute;
  inset: calc((var(--uilo-size-24) - var(--uilo-control-height-touch)) / 2);
  content: '';
}

:global(html[data-uilo-touch] .u-cascader :where(.u-tag__close)) {
  position: relative;
}

:global(html[data-uilo-touch] .u-cascader :where(.u-tag__close)::after) {
  position: absolute;
  inset: calc((var(--uilo-size-16) - var(--uilo-control-height-touch)) / 2);
  content: '';
}

@media (prefers-reduced-motion: reduce) {
  .u-cascader,
  .u-cascader__arrow {
    transition: none;
  }
}
</style>
