import { test, expect } from '@playwright/test'

test.describe('Dashboard Page', () => {
  test('should display title, metrics and charts', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByTestId('page-title')).toHaveText('如意数据大屏')
    await expect(page.getByTestId('screen-header')).toBeVisible()

    await expect(page.getByTestId('metric-card').first()).toBeVisible({ timeout: 10000 })

    await expect(page.getByTestId('line-chart')).toBeVisible({ timeout: 10000 })
    await expect(page.getByTestId('map-chart')).toBeVisible()
    await expect(page.getByTestId('bar-chart')).toBeVisible()
    await expect(page.getByTestId('pie-chart')).toBeVisible()
    await expect(page.getByTestId('radar-chart')).toBeVisible()

    const title = await page.title()
    expect(title).toContain('RuyiBigScreen')
  })
})
