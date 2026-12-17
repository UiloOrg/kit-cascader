import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('级联选择覆盖 · 多选策略、最大数量与父级替换', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=multiple');
  const trigger = page.locator('#multiple-cascader');
  const panel = page.locator('.u-cascader__panel');
  const openMulti = async (): Promise<void> => {
    await trigger.click({ position: { x: 6, y: 6 } });
    await expect(panel).toBeVisible();
  };

  await page.getByRole('button', { name: '全部', exact: true }).click();
  await openMulti();
  await panel.getByRole('treeitem', { name: '滨江区' }).click();
  await expect(trigger.locator('.u-tag')).toHaveCount(3);
  await expect(trigger).toContainText('滨江区');
  await panel.getByRole('treeitem', { name: '西湖区' }).click();
  await expect(trigger.locator('.u-tag')).toHaveCount(2);
  await expect(trigger).not.toContainText('西湖区');
  await panel.getByRole('treeitem', { name: '西湖区' }).click();
  await expect(trigger.locator('.u-tag')).toHaveCount(3);
  await panel.getByRole('treeitem', { name: '上海' }).click();
  await expect(trigger.locator('.u-tag')).toHaveCount(3);
  await expect(trigger).toContainText('西湖区');

  await page.goto('/?demo=multiple');
  await expect(trigger).toBeVisible();
  await openMulti();
  await panel.getByRole('treeitem', { name: '浙江' }).click();
  await expect(trigger.locator('.u-tag')).toHaveCount(2);
  await expect(trigger).toContainText('浙江');
  await expect(trigger).not.toContainText('西湖区');
  await panel.getByRole('treeitem', { name: '杭州' }).click();
  await expect(trigger.locator('.u-tag')).toHaveCount(2);
  await expect(trigger).not.toContainText('杭州');

  await page.goto('/?demo=multiple');
  await page.getByRole('button', { name: '子级', exact: true }).click();
  await openMulti();
  await panel.getByRole('treeitem', { name: '浙江' }).click();
  await expect(trigger.locator('.u-tag')).toHaveCount(2);
  await expect(trigger).toContainText('西湖区');
  await panel.getByRole('treeitem', { name: '杭州' }).click();
  await panel.getByRole('treeitem', { name: '滨江区' }).click();
  await expect(trigger).toContainText('滨江区');
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await trigger.locator('.u-tag__close').first().click();
  await expect(trigger.locator('.u-tag')).toHaveCount(2);
  await trigger.locator('.u-cascader__clear').click();
  await expect(trigger.locator('.u-tag')).toHaveCount(0);
  await captureStep(page, testInfo, '08-multi-strategy', {
    selector: '#multiple-cascader',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});

test('级联选择覆盖 · changeOnSelect、空选项与全禁用键盘', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=changeOnSelect');
  const single = page.getByRole('combobox', { name: '任意层级可选' });
  await single.click();
  const panel = page.locator('.u-cascader__panel');
  await expect(panel).toBeVisible();
  await panel.getByRole('treeitem', { name: '江苏' }).click();
  await expect(panel).toBeHidden();
  await expect(single).toBeFocused();
  await expect(single).toContainText('江苏');
  await captureStep(page, testInfo, '09-change-on-select', {
    selector: '.u-cascader',
    kind: 'after',
  });

  await page.goto('/?demo=coverage');
  const empty = page.locator('#empty-cascader');
  await empty.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.u-cascader__panel')).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Escape');
  await expect(page.locator('.u-cascader__panel')).toHaveCount(0);
  await empty.focus();
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('.u-cascader__panel')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.u-cascader__panel')).toHaveCount(0);

  const disabled = page.locator('#all-disabled-cascader');
  await disabled.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.u-cascader__panel')).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('End');
  await page.keyboard.press('Escape');
  await expect(page.locator('.u-cascader__panel')).toHaveCount(0);

  expect(errors).toEqual([]);
});

test('级联选择覆盖 · 搜索切分、自定义过滤与搜索键盘', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=searchable');
  const trigger = page.getByRole('combobox', { name: '搜索地区' });
  const panel = page.locator('.u-cascader__panel');
  await trigger.click();
  await expect(panel).toBeVisible();
  const search = panel.locator('.u-cascader__search');
  await search.fill('区');
  await expect(panel.locator('.u-cascader__result')).not.toHaveCount(0);
  await expect(panel.locator('.u-cascader__result .u-cascader__match').first()).toHaveText('区');
  await captureStep(page, testInfo, '10-search-split', {
    selector: '.u-cascader__panel',
    kind: 'focus',
  });

  await search.fill('');
  await search.press('Enter');
  await expect(panel).toBeVisible();
  await search.fill('不存在');
  await search.press('Enter');
  await expect(panel).toBeVisible();
  await search.fill('玄武');
  await search.press('Enter');
  await expect(panel).toBeHidden();
  await expect(trigger).toContainText('玄武区');

  await trigger.click();
  await expect(panel).toBeVisible();
  await search.fill('浙江');
  await search.press('Escape');
  await expect(panel).toBeVisible();
  await expect(search).toHaveValue('');
  await search.press('Escape');
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(panel).toBeVisible();
  await search.fill('浙江');
  await search.press('ArrowDown');
  await expect(panel.locator('.u-cascader__result:focus')).toContainText('浙江');
  await captureStep(page, testInfo, '11-custom-filter', {
    selector: '.u-cascader__panel',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});

test('级联选择覆盖 · 面板键盘导航、End 与 Tab 关闭', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  const trigger = page.locator('#app .u-cascader');
  const panel = page.locator('.u-cascader__panel');
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await expect(page.locator('.u-cascader__option:focus')).toContainText('西湖区');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('杭州');
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('宁波');
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('杭州');
  await page.keyboard.press('End');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('宁波');
  await page.keyboard.press('Home');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('杭州');
  await page.keyboard.press('Space');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('西湖区');
  await page.keyboard.press('Enter');
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await expect(page.locator('.u-cascader__option:focus')).toContainText('西湖区');
  await page.keyboard.press('Tab');
  await expect(panel).toBeHidden();
  await captureStep(page, testInfo, '12-keyboard-panel', {
    selector: '#app .u-cascader',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});

test('级联选择覆盖 · 搜索结果面板键盘落到首项', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  const trigger = page.locator('#app .u-cascader');
  await trigger.click();
  const panel = page.locator('.u-cascader__panel');
  await panel.locator('.u-cascader__search').fill('浙江');
  await panel.dispatchEvent('keydown', { key: 'ArrowDown' });
  await expect(panel.locator('.u-cascader__result:focus')).toContainText('浙江');
  await captureStep(page, testInfo, '13-search-panel-key', {
    selector: '.u-cascader__panel',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});

test('级联选择覆盖 · 懒加载成功、失败重试、搜索、键盘与 hover', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=coverage');
  const lazy = page.locator('#lazy-cascader');
  const panel = page.locator('.u-cascader__panel');
  await lazy.click();
  await expect(panel).toBeVisible();
  await panel.locator('.u-cascader__search').fill('成功');
  const result = panel.locator('.u-cascader__result');
  await expect(result).toHaveCount(1);
  await result.click();
  await expect(panel.getByRole('treeitem', { name: '成功子级' })).toBeVisible();
  await panel.getByRole('treeitem', { name: '成功子级' }).click();
  await expect(panel).toBeHidden();
  await expect(lazy).toContainText('成功子级');

  await lazy.click();
  await expect(panel).toBeVisible();
  await panel.getByRole('treeitem', { name: '失败重试' }).click();
  await panel.getByRole('treeitem', { name: '失败重试' }).click();
  await expect(panel.getByRole('treeitem', { name: '恢复子级' })).toBeVisible();
  await expect(panel.getByRole('treeitem', { name: '恢复子级' })).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();

  await page.goto('/?demo=coverage');
  const lazyKeyboard = page.locator('#lazy-cascader');
  const keyboardPanel = page.locator('.u-cascader__panel');
  await lazyKeyboard.focus();
  await page.keyboard.press('Enter');
  await expect(keyboardPanel).toBeVisible();
  await expect(page.locator('.u-cascader__option:focus')).toContainText('成功');
  await page.keyboard.press('Enter');
  await expect(keyboardPanel.locator('.u-cascader__option:focus')).toContainText('成功子级');
  const slow = keyboardPanel.getByRole('treeitem', { name: '慢加载' });
  await slow.click();
  await slow.click();
  await expect(keyboardPanel.getByRole('treeitem', { name: '慢子级' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(keyboardPanel).toBeHidden();

  await page.goto('/?demo=coverage');
  const hoverLazy = page.locator('#lazy-hover-cascader');
  const hoverPanel = page.locator('.u-cascader__panel');
  await hoverLazy.click();
  await expect(hoverPanel).toBeVisible();
  await hoverPanel.getByRole('treeitem', { name: '悬停根' }).hover();
  await expect(hoverPanel.getByRole('treeitem', { name: '悬停子级' })).toBeVisible();
  await captureStep(page, testInfo, '14-lazy-hover', {
    selector: '#lazy-hover-cascader',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});

test('级联选择覆盖 · 实例暴露、外部关闭与选项重置', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  const trigger = page.locator('#app .u-cascader');
  const panel = page.locator('.u-cascader__panel');
  const viewport = page.viewportSize();
  const outsideX = (viewport?.width ?? 1280) - 8;
  const outsideY = (viewport?.height ?? 720) - 8;
  await trigger.click();
  await expect(panel).toBeVisible();
  await page.mouse.click(outsideX, outsideY);
  await expect(panel).toBeHidden();

  await page.locator('.u-popover__trigger').first().dispatchEvent('click');
  await expect(panel).toBeVisible();
  await page.mouse.click(outsideX, outsideY);
  await expect(panel).toBeHidden();
  await trigger.locator('.u-cascader__clear').click();
  await expect(trigger).toContainText('请选择地区');

  await page.goto('/?demo=coverage');
  await page.locator('#expose-read').click();
  await expect(page.locator('#expose-output')).toContainText('u-cascader');
  await expect(page.locator('#expose-output')).toContainText('|popover|');
  await page.locator('#expose-open').click();
  await expect(page.locator('.u-cascader__panel')).toBeVisible();
  await page.locator('#expose-focus').click();
  await expect(page.locator('#expose-cascader')).toBeFocused();
  await page.locator('#expose-open').click();
  await expect(page.locator('.u-cascader__panel')).toBeVisible();
  await page.locator('#expose-close').click();
  await expect(page.locator('.u-cascader__panel')).toBeHidden();
  await page.locator('#expose-clear').click();
  await expect(page.locator('#expose-value')).toHaveText('');

  await page.locator('#switch-options').click();
  const reactive = page.locator('#reactive-cascader');
  await reactive.click();
  await expect(
    page.locator('.u-cascader__panel').getByRole('treeitem', { name: '刷新选项' }),
  ).toBeVisible();
  await captureStep(page, testInfo, '15-expose-reactive', {
    selector: '#reactive-cascader',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});
