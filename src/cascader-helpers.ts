import type {
  CascaderCheckedStrategy,
  CascaderFieldNames,
  CascaderOption,
  CascaderValue,
} from './UCascader.vue';

/** 规范化后的选项节点，value/label 必定存在。 */
export interface CascaderNormalizedOption extends CascaderOption {
  value: CascaderValue;
  label: string;
  children?: CascaderNormalizedOption[];
}

/** 级联选项在树中的位置信息。 */
export interface CascaderOptionInfo {
  option: CascaderNormalizedOption;
  level: number;
  path: CascaderNormalizedOption[];
  key: string;
}

/** 默认字段映射。 */
export const DEFAULT_CASCADER_FIELD_NAMES: Required<CascaderFieldNames> = {
  value: 'value',
  label: 'label',
  children: 'children',
  disabled: 'disabled',
  isLeaf: 'isLeaf',
};

/** 合并默认字段映射，空字符串回退到默认值。 */
export const resolveCascaderFieldNames = (
  fieldNames?: CascaderFieldNames,
): Required<CascaderFieldNames> => ({
  value: fieldNames?.value || DEFAULT_CASCADER_FIELD_NAMES.value,
  label: fieldNames?.label || DEFAULT_CASCADER_FIELD_NAMES.label,
  children: fieldNames?.children || DEFAULT_CASCADER_FIELD_NAMES.children,
  disabled: fieldNames?.disabled || DEFAULT_CASCADER_FIELD_NAMES.disabled,
  isLeaf: fieldNames?.isLeaf || DEFAULT_CASCADER_FIELD_NAMES.isLeaf,
});

/** 比较两个级联值是否等价。 */
export const sameCascaderValue = (a: CascaderValue, b: CascaderValue): boolean =>
  a === b || String(a) === String(b);

/** 生成一条选项路径的稳定键。 */
export const cascaderPathKey = (path: CascaderOption[]): string =>
  path.map((option) => `${typeof option.value}:${String(option.value)}`).join('\u0000');

/** 按字段映射把原始选项规范化为 value/label/children/disabled 结构，并保留原始字段。 */
export const normalizeCascaderOptions = (
  options: CascaderOption[],
  fieldNames: Required<CascaderFieldNames>,
  lazyChildren?: Map<string, CascaderOption[]>,
): CascaderNormalizedOption[] => {
  const normalizeLevel = (
    nodes: CascaderOption[],
    parentPath: CascaderNormalizedOption[],
  ): CascaderNormalizedOption[] =>
    nodes.map((node) => {
      const normalized: CascaderNormalizedOption = {
        ...(node as Record<string, unknown>),
        value: node[fieldNames.value] as CascaderValue,
        label: node[fieldNames.label] as string,
        disabled: Boolean(node[fieldNames.disabled]),
        isLeaf: Boolean(node[fieldNames.isLeaf]),
      } as CascaderNormalizedOption;
      const path = [...parentPath, normalized];
      const key = cascaderPathKey(path);
      const rawChildren = lazyChildren?.get(key) ?? node[fieldNames.children];
      const children = Array.isArray(rawChildren) ? (rawChildren as CascaderOption[]) : [];
      const normalizedChildren = normalizeLevel(children, path);
      if (normalizedChildren.length) normalized.children = normalizedChildren;
      else delete normalized.children;
      return normalized;
    });
  return normalizeLevel(options, []);
};

/** 展平选项树并记录层级与完整路径。 */
export const flattenCascaderOptions = (
  options: CascaderOption[],
  level = 0,
  parentPath: CascaderOption[] = [],
): CascaderOptionInfo[] => {
  const out: CascaderOptionInfo[] = [];
  for (const option of options) {
    const path = [...parentPath, option];
    out.push({
      option: option as CascaderNormalizedOption,
      level,
      path: path as CascaderNormalizedOption[],
      key: cascaderPathKey(path),
    });
    if (option.children?.length) {
      out.push(...flattenCascaderOptions(option.children, level + 1, path));
    }
  }
  return out;
};

/** 按值查找第一个匹配的选项信息。 */
export const findCascaderInfo = (
  infos: CascaderOptionInfo[],
  value: CascaderValue,
): CascaderOptionInfo | undefined =>
  infos.find((info) => sameCascaderValue(info.option.value, value));

/** 收集某个节点的全部后代值。 */
export const collectCascaderDescendantValues = (
  option: CascaderNormalizedOption,
): CascaderValue[] => {
  const values: CascaderValue[] = [];
  for (const child of option.children ?? []) {
    values.push(child.value);
    values.push(...collectCascaderDescendantValues(child));
  }
  return values;
};

/** 按多选策略合并新选中的值。 */
export const applyCascaderCheckedStrategy = (
  current: CascaderValue[],
  info: CascaderOptionInfo,
  strategy: CascaderCheckedStrategy,
): CascaderValue[] => {
  const value = info.option.value;
  if (strategy === 'all') return [...current, value];
  const ancestors = info.path.slice(0, -1).map((option) => option.value);
  if (strategy === 'child') {
    if (info.option.children?.length) return current;
    return [
      ...current.filter((item) => !ancestors.some((ancestor) => sameCascaderValue(item, ancestor))),
      value,
    ];
  }
  if (ancestors.some((ancestor) => current.some((item) => sameCascaderValue(item, ancestor)))) {
    return current;
  }
  const descendants = collectCascaderDescendantValues(info.option);
  return [
    ...current.filter(
      (item) => !descendants.some((descendant) => sameCascaderValue(item, descendant)),
    ),
    value,
  ];
};

/** 按关键词过滤选项，保留完整路径信息。 */
export const filterCascaderInfos = (
  infos: CascaderOptionInfo[],
  query: string,
): CascaderOptionInfo[] => {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return infos;
  return infos.filter((info) => info.option.label.toLowerCase().includes(keyword));
};

/** 选项显示文本；开启 showPath 时输出完整路径。 */
export const formatCascaderPath = (
  info: CascaderOptionInfo,
  showPath: boolean,
  separator = ' / ',
): string =>
  showPath ? info.path.map((option) => option.label).join(separator) : info.option.label;

/** 选项的父级路径文本。 */
export const formatCascaderParentPath = (info: CascaderOptionInfo, separator = ' / '): string =>
  info.path
    .slice(0, -1)
    .map((option) => option.label)
    .join(separator);

/** 搜索命中的文本片段。 */
export interface CascaderTextPart {
  /** 片段文本。 */
  text: string;
  /** 是否为关键词命中片段。 */
  matched: boolean;
}

/** 按关键词切分文本，供搜索结果加粗命中片段。 */
export const splitCascaderMatches = (text: string, query: string): CascaderTextPart[] => {
  const keyword = query.trim().toLowerCase();
  if (!keyword || !text) return [{ text, matched: false }];
  const lower = text.toLowerCase();
  const parts: CascaderTextPart[] = [];
  let cursor = 0;
  while (cursor < text.length) {
    const index = lower.indexOf(keyword, cursor);
    if (index === -1) {
      parts.push({ text: text.slice(cursor), matched: false });
      break;
    }
    if (index > cursor) parts.push({ text: text.slice(cursor, index), matched: false });
    parts.push({ text: text.slice(index, index + keyword.length), matched: true });
    cursor = index + keyword.length;
  }
  return parts;
};
