import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('级联选择：列式面板、搜索路径与键盘', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  const trigger = page.locator('#app .u-cascader');
  await expect(trigger).toBeVisible();
  await expect(trigger).toContainText('浙江 / 杭州 / 西湖区');
  await captureStep(page, testInfo, '01-entry', { selector: '.u-cascader' });

  await trigger.click();
  const panel = page.locator('.u-cascader__panel');
  await expect(panel).toBeVisible();
  await expect(page.locator('.u-cascader__column')).toHaveCount(3);
  await expect(
    page.locator('.u-cascader__column').nth(0).getByRole('treeitem', { name: '浙江' }),
  ).toHaveClass(/is-selected-path/);
  await expect(
    page.locator('.u-cascader__column').nth(0).getByRole('treeitem', { name: '浙江' }),
  ).toHaveClass(/is-expanded/);
  await expect(
    page.locator('.u-cascader__column').nth(1).getByRole('treeitem', { name: '杭州' }),
  ).toHaveClass(/is-selected-path/);
  await expect(
    page.locator('.u-cascader__column').nth(1).getByRole('treeitem', { name: '杭州' }),
  ).toHaveClass(/is-expanded/);
  await expect(
    page.locator('.u-cascader__column').nth(2).getByRole('treeitem', { name: '西湖区' }),
  ).toHaveClass(/is-selected/);
  const layout = await page.evaluate(() => {
    const panel = document.querySelector<HTMLElement>('.u-popover');
    const columns = document.querySelector<HTMLElement>('.u-cascader__columns');
    return {
      panelWidth: panel?.getBoundingClientRect().width ?? 0,
      scrollWidth: columns?.scrollWidth ?? 0,
      clientWidth: columns?.clientWidth ?? 0,
    };
  });
  expect(layout.panelWidth).toBeGreaterThanOrEqual(3 * 144);
  expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth + 1);
  await captureStep(page, testInfo, '02-columns', { selector: '.u-cascader__panel' });

  await page.locator('.u-cascader__column').nth(1).getByRole('treeitem', { name: '宁波' }).click();
  await expect(page.locator('.u-cascader__column')).toHaveCount(3);
  await page
    .locator('.u-cascader__column')
    .nth(2)
    .getByRole('treeitem', { name: '海曙区' })
    .click();
  await expect(panel).toBeHidden();
  await expect(trigger).toContainText('浙江 / 宁波 / 海曙区');
  await captureStep(page, testInfo, '03-selected', { selector: '.u-cascader', kind: 'after' });

  await trigger.click();
  await page.locator('.u-cascader__search').fill('玄武');
  const result = page.locator('.u-cascader__result');
  await expect(result).toHaveCount(1);
  await expect(result).toContainText('玄武区');
  await expect(result).toContainText('江苏 / 南京');
  await expect(result.locator('.u-cascader__match')).toHaveText('玄武');
  await result.click();
  await expect(trigger).toContainText('江苏 / 南京 / 玄武区');
  await captureStep(page, testInfo, '04-search', { selector: '.u-cascader', kind: 'after' });

  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('玄武区');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('南京');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('江苏');
  await page.keyboard.press('Home');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('浙江');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('杭州');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.u-cascader__option:focus')).toContainText('浙江');
  await captureStep(page, testInfo, '05-keyboard', { selector: '.u-cascader__panel' });
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();

  expect(errors).toEqual([]);
});

test('级联选择：hover 展开、折叠标签与加载态', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=expandTrigger');
  const hoverTrigger = page.locator('#expand-trigger-cascader');
  await hoverTrigger.click();
  await page.locator('.u-cascader__column').first().getByRole('treeitem', { name: '浙江' }).hover();
  await expect(page.locator('.u-cascader__column')).toHaveCount(2);
  await page.locator('.u-cascader__column').nth(1).getByRole('treeitem', { name: '杭州' }).hover();
  await expect(page.locator('.u-cascader__column')).toHaveCount(3);
  await page
    .locator('.u-cascader__column')
    .nth(2)
    .getByRole('treeitem', { name: '西湖区' })
    .click();
  await expect(hoverTrigger).toContainText('浙江 / 杭州 / 西湖区');
  await captureStep(page, testInfo, '08-hover', {
    selector: '#expand-trigger-cascader',
    kind: 'after',
  });

  await page.goto('/?demo=collapseTags');
  const collapse = page.locator('#collapse-tags-cascader');
  await expect(collapse.locator('.u-tag:not(.u-cascader__collapsed)')).toHaveCount(1);
  await expect(collapse.locator('.u-cascader__collapsed')).toHaveText('+2');
  await captureStep(page, testInfo, '09-collapse', {
    selector: '#collapse-tags-cascader',
    kind: 'after',
  });

  await collapse.locator('.u-cascader__collapsed').click();
  await expect(collapse.locator('.u-tag:not(.u-cascader__collapsed)')).toHaveCount(3);
  await expect(collapse.locator('.u-cascader__collapsed')).toHaveText('收起');
  await captureStep(page, testInfo, '09b-collapse-expanded', {
    selector: '#collapse-tags-cascader',
    kind: 'after',
  });
  await collapse.locator('.u-cascader__collapsed').click();
  await expect(collapse.locator('.u-tag:not(.u-cascader__collapsed)')).toHaveCount(1);
  await expect(collapse.locator('.u-cascader__collapsed')).toHaveText('+2');

  await page.goto('/?demo=loading');
  await page.getByRole('button', { name: '切换加载' }).click();
  await page.locator('#loading-cascader').click();
  await expect(page.locator('.u-cascader__skeleton')).toBeVisible();
  await expect(page.locator('.u-cascader__panel')).toHaveAttribute('aria-busy', 'true');
  await captureStep(page, testInfo, '10-loading', {
    selector: '.u-cascader__panel',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});

test('级联选择：多选标签、删除与只读禁用', async ({ page }, testInfo) => {
  await page.goto('/?demo=multiple');
  const multi = page.locator('#multiple-cascader');
  await expect(multi).toBeVisible();
  await expect(multi.locator('.u-tag')).toHaveCount(2);

  await multi.click({ position: { x: 12, y: 12 } });
  const panel = page.locator('.u-cascader__panel');
  await expect(panel).toBeVisible();
  await page
    .locator('.u-cascader__column')
    .nth(2)
    .getByRole('treeitem', { name: '滨江区' })
    .click();
  await expect(multi.locator('.u-tag')).toHaveCount(3);
  await captureStep(page, testInfo, '06-multiple', {
    selector: '#multiple-cascader',
    kind: 'after',
  });

  await multi.locator('.u-tag__close').first().click();
  await expect(multi.locator('.u-tag')).toHaveCount(2);
  await captureStep(page, testInfo, '07-remove-tag', {
    selector: '#multiple-cascader',
    kind: 'after',
  });

  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await page.goto('/?demo=states');
  await page.locator('#states-readonly').click();
  await expect(page.locator('.u-cascader__panel')).toHaveCount(0);
  await page.locator('#states-disabled').click({ force: true });
  await expect(page.locator('.u-cascader__panel')).toHaveCount(0);
});

test('桌面 · 展开项在亮/暗主题有可见标记', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.getByRole('combobox', { name: '地区' }).click();
  const expanded = page.locator('.u-cascader__option.is-expanded').first();
  await expect(expanded).toBeVisible();
  const read = () =>
    expanded.evaluate((element) => {
      const styles = getComputedStyle(element);
      return {
        background: styles.backgroundColor,
        color: styles.color,
        border: styles.borderInlineStartColor,
      };
    });
  const light = await read();
  expect(light.background).not.toBe('rgba(0, 0, 0, 0)');
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
  const dark = await read();
  expect(dark.background).not.toBe(light.background);
  expect(dark.color).not.toBe(light.color);
  expect(dark.border).not.toBe(light.border);
  await captureStep(page, testInfo, '07-expanded-dark', { selector: '.u-cascader__panel' });
});

test('桌面 · 单选切换分支后只高亮当前路径', async ({ page }, testInfo) => {
  await page.goto('/');
  const trigger = page.getByRole('combobox', { name: '地区' });
  await trigger.click();
  const panel = page.locator('.u-cascader__panel');
  await expect(panel).toBeVisible();

  await panel.getByRole('treeitem', { name: '江苏' }).click();
  const zhejiang = page
    .locator('.u-cascader__column')
    .nth(0)
    .getByRole('treeitem', { name: '浙江' });
  const jiangsu = page
    .locator('.u-cascader__column')
    .nth(0)
    .getByRole('treeitem', { name: '江苏' });
  await expect(jiangsu).toHaveClass(/is-selected-path/);
  await expect(zhejiang).not.toHaveClass(/is-selected-path/);
  const twoColumnLayout = await page.evaluate(() => {
    const columns = document.querySelector<HTMLElement>('.u-cascader__columns');
    return { scrollWidth: columns?.scrollWidth ?? 0, clientWidth: columns?.clientWidth ?? 0 };
  });
  expect(twoColumnLayout.scrollWidth).toBeLessThanOrEqual(twoColumnLayout.clientWidth + 1);

  await panel.getByRole('treeitem', { name: '南京' }).click();
  await panel.getByRole('treeitem', { name: '玄武区' }).click();
  await expect(trigger).toContainText('玄武区');

  await trigger.click();
  await expect(page.locator('.u-cascader__panel')).toBeVisible();
  await expect(
    page.locator('.u-cascader__column').nth(0).getByRole('treeitem', { name: '浙江' }),
  ).not.toHaveClass(/is-selected-path/);
  await expect(
    page.locator('.u-cascader__column').nth(0).getByRole('treeitem', { name: '江苏' }),
  ).toHaveClass(/is-selected-path/);
  await expect(
    page.locator('.u-cascader__column').nth(1).getByRole('treeitem', { name: '南京' }),
  ).toHaveClass(/is-selected-path/);
  await captureStep(page, testInfo, '11-single-switch', { selector: '.u-cascader__panel' });
});
