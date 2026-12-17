import { expect, test, type Locator, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

const openTrigger = async (trigger: Locator): Promise<void> => {
  const box = await trigger.boundingBox();
  await trigger.click({ position: { x: 4, y: Math.max(4, (box?.height ?? 32) / 2) } });
};

const prepare = async (page: Page, demo = 'multiple'): Promise<void> => {
  await page.addInitScript(() => {
    const apply = (): void => {
      document.documentElement?.setAttribute('data-uilo-touch', '');
    };
    apply();
    document.addEventListener('DOMContentLoaded', apply);
  });
  await page.goto(`/?demo=${demo}`);
  await page.locator('.u-cascader').first().waitFor();
};

test('移动端 · 底部面板、触屏尺寸与焦点返回', async ({ page }, testInfo) => {
  await prepare(page);
  const trigger = page.locator('#multiple-cascader');
  await captureStep(page, testInfo, '01-entry', { selector: '#multiple-cascader' });

  await openTrigger(trigger);
  const drawer = page.locator('.u-drawer');
  await expect(drawer).toBeVisible();
  const closeGeometry = await page.evaluate(() =>
    [...document.querySelectorAll('.u-drawer .u-tag')].map((tag) => {
      const close = tag.querySelector<HTMLElement>('.u-tag__close');
      if (!close) return true;
      const tr = tag.getBoundingClientRect();
      const cr = close.getBoundingClientRect();
      return (
        cr.top >= tr.top - 1 &&
        cr.bottom <= tr.bottom + 1 &&
        cr.left >= tr.left - 1 &&
        cr.right <= tr.right + 1
      );
    }),
  );
  expect(closeGeometry.every(Boolean)).toBe(true);
  await expect(drawer.locator('.u-cascader__drill-path')).toContainText('浙江');
  await expect(drawer.locator('.u-cascader__drill-path')).toContainText('杭州');
  await expect(drawer.locator('.u-cascader__drill-crumb[aria-selected="true"]')).toContainText(
    '西湖区',
  );

  const metrics = await page.evaluate(() => {
    const panel = document.querySelector<HTMLElement>('.u-drawer');
    const option = document.querySelector<HTMLElement>('.u-drawer .u-cascader__option');
    const search = document.querySelector<HTMLElement>('.u-drawer .u-cascader__search');
    const action = document.querySelector<HTMLElement>('[data-uilo-drawer-action="confirm"]');
    const rect = panel?.getBoundingClientRect();
    return {
      width: rect?.width ?? 0,
      height: rect?.height ?? 0,
      bottom: rect?.bottom ?? 0,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      optionHeight: option?.getBoundingClientRect().height ?? 0,
      optionFont: option ? Number.parseFloat(getComputedStyle(option).fontSize) : 0,
      searchFont: search ? Number.parseFloat(getComputedStyle(search).fontSize) : 0,
      actionHeight: action?.getBoundingClientRect().height ?? 0,
      pageWidth: document.documentElement.scrollWidth,
    };
  });

  expect(metrics.width).toBeGreaterThanOrEqual(metrics.viewportWidth - 2);
  expect(metrics.height).toBeLessThanOrEqual(metrics.viewportHeight * 0.8 + 2);
  expect(Math.abs(metrics.bottom - metrics.viewportHeight)).toBeLessThanOrEqual(2);
  expect(metrics.optionHeight).toBeGreaterThanOrEqual(44);
  expect(metrics.optionFont).toBeGreaterThanOrEqual(16);
  expect(metrics.searchFont).toBeGreaterThanOrEqual(16);
  expect(metrics.actionHeight).toBeGreaterThanOrEqual(44);
  expect(metrics.pageWidth).toBeLessThanOrEqual(metrics.viewportWidth + 1);
  await captureStep(page, testInfo, '02-sheet', { selector: '.u-drawer', kind: 'after' });

  await drawer.getByRole('treeitem', { name: '滨江区' }).click();
  await expect(drawer.locator('.u-tag')).toHaveCount(3);
  await captureStep(page, testInfo, '03-draft', { selector: '.u-drawer', kind: 'focus' });

  await drawer.getByRole('button', { name: '确认' }).click();
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger).toContainText('滨江区');
  await captureStep(page, testInfo, '04-result', {
    selector: '#multiple-cascader',
    kind: 'after',
  });

  await openTrigger(trigger);
  await expect(drawer).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();

  await openTrigger(trigger);
  await expect(drawer).toBeVisible();
  const search = page.locator('.u-drawer .u-cascader__search');
  await search.fill('玄武');
  const result = page.locator('.u-drawer .u-cascader__result');
  await expect(result).toHaveCount(1);
  await expect(result).toContainText('玄武区');
  await expect(result).toContainText('江苏 / 南京');
  await captureStep(page, testInfo, '05-search', {
    selector: '.u-drawer',
    kind: 'focus',
  });
});

test('移动端 · 父项路径可见并逐级返回', async ({ page }, testInfo) => {
  await prepare(page);
  const trigger = page.locator('#multiple-cascader');
  await openTrigger(trigger);
  const drawer = page.locator('.u-drawer');
  await expect(drawer).toBeVisible();

  await expect(drawer.locator('.u-cascader__drill-path')).toContainText('浙江');
  await expect(drawer.locator('.u-cascader__drill-path')).toContainText('杭州');
  const tabs = drawer.locator('.u-cascader__tabs [role="tab"]');
  await expect(tabs).toHaveCount(3);
  const metrics = await page.evaluate(() => {
    const column = document.querySelector<HTMLElement>('.u-cascader__column--sheet');
    const panel = document.querySelector<HTMLElement>('.u-drawer');
    const tablist = document.querySelector<HTMLElement>('.u-cascader__tabs');
    return {
      columnScroll: column?.scrollWidth ?? 0,
      columnClient: column?.clientWidth ?? 0,
      panelScroll: panel?.scrollWidth ?? 0,
      tabScroll: tablist?.scrollWidth ?? 0,
      tabClient: tablist?.clientWidth ?? 0,
      viewport: window.innerWidth,
    };
  });
  expect(metrics.columnScroll).toBeLessThanOrEqual(metrics.columnClient + 1);
  expect(metrics.panelScroll).toBeLessThanOrEqual(metrics.viewport + 1);
  expect(metrics.tabScroll).toBeGreaterThanOrEqual(metrics.tabClient);
  await captureStep(page, testInfo, '06-tabs', { selector: '.u-cascader__drill-path' });

  await tabs.first().click();
  await expect(tabs).toHaveCount(1);
  await expect(drawer.getByRole('treeitem', { name: '浙江' })).toBeVisible();
  await expect(drawer.getByRole('treeitem', { name: '江苏' })).toBeVisible();

  await drawer.getByRole('treeitem', { name: '浙江' }).click();
  await expect(tabs).toHaveCount(2);
  await expect(drawer.getByRole('treeitem', { name: '宁波' })).toBeVisible();
  await drawer.getByRole('treeitem', { name: '宁波' }).click();
  await expect(drawer.locator('.u-cascader__drill-path')).toContainText('宁波');
  await expect(drawer.getByRole('treeitem', { name: '海曙区' })).toBeVisible();
  await captureStep(page, testInfo, '06-drill', { selector: '.u-drawer', kind: 'focus' });
});

test('移动端覆盖 · 多选草稿标签、搜索选中、清空与取消', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await prepare(page);
  const trigger = page.locator('#multiple-cascader');
  await openTrigger(trigger);
  const drawer = page.locator('.u-drawer');
  await expect(drawer).toBeVisible();
  await expect(drawer.locator('.u-cascader__sheet-tags .u-tag')).toHaveCount(2);
  await drawer.locator('.u-cascader__sheet-tags .u-tag__close').first().click();
  await expect(drawer.locator('.u-cascader__sheet-tags .u-tag')).toHaveCount(1);

  const search = drawer.locator('.u-cascader__search');
  await search.fill('玄武');
  const result = drawer.locator('.u-cascader__result');
  await expect(result).toHaveCount(1);
  await result.click();
  await expect(drawer.locator('.u-cascader__sheet-tags .u-tag')).toHaveCount(2);
  await expect(drawer.locator('.u-cascader__sheet-tags')).toContainText('玄武区');

  await trigger.locator('.u-cascader__clear').dispatchEvent('click');
  await expect(drawer.locator('.u-cascader__sheet-tags .u-tag')).toHaveCount(0);
  await drawer.locator('[data-uilo-drawer-action="cancel"]').click();
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger.locator('.u-tag')).toHaveCount(2);
  await expect(trigger).toContainText('西湖区');

  await openTrigger(trigger);
  await expect(drawer).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();

  await openTrigger(trigger);
  await expect(drawer).toBeVisible();
  const tabs = drawer.locator('.u-cascader__tabs [role="tab"]');
  await expect(tabs).toHaveCount(3);
  await tabs.first().click();
  await expect(tabs).toHaveCount(1);
  await expect(tabs.first()).toContainText('选择地区');
  await expect(drawer.getByRole('treeitem', { name: '浙江' })).toBeVisible();
  await drawer.locator('.u-cascader__search').fill('玄武');
  await drawer.locator('.u-cascader__result').click();
  await drawer.locator('[data-uilo-drawer-action="confirm"]').click();
  await expect(drawer).toBeHidden();
  await expect(trigger.locator('.u-tag')).toHaveCount(3);
  await expect(trigger).toContainText('玄武区');
  await captureStep(page, testInfo, '07-draft-drill', {
    selector: '#multiple-cascader',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});

test('移动端覆盖 · 折叠标签抽屉展开收起', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await prepare(page, 'collapseTags');
  const trigger = page.locator('#collapse-tags-cascader');
  await expect(trigger.locator('.u-tag:not(.u-cascader__collapsed)')).toHaveCount(1);
  await expect(trigger.locator('.u-cascader__collapsed')).toHaveText('+2');
  await openTrigger(trigger);
  const drawer = page.locator('.u-drawer');
  await expect(drawer).toBeVisible();
  const sheetTags = drawer.locator('.u-cascader__sheet-tags');
  await expect(sheetTags.locator('.u-tag:not(.u-cascader__collapsed)')).toHaveCount(1);
  const collapsed = sheetTags.locator('.u-cascader__collapsed');
  await expect(collapsed).toHaveText('+2');
  await collapsed.click();
  await expect(sheetTags.locator('.u-tag:not(.u-cascader__collapsed)')).toHaveCount(3);
  await expect(collapsed).toHaveText('收起');
  await collapsed.click();
  await expect(sheetTags.locator('.u-tag:not(.u-cascader__collapsed)')).toHaveCount(1);
  await expect(collapsed).toHaveText('+2');
  await captureStep(page, testInfo, '08-sheet-collapse', {
    selector: '.u-drawer',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});
