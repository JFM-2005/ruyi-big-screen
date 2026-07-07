import { test, expect } from '@playwright/test'

test.describe('Dashboard Page', () => {
  test('should display title, metrics and charts', async ({ page }) => {
    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })

    await page.goto('/')

    await expect(page.getByTestId('page-title')).toHaveText('数据大屏')
    await expect(page.getByTestId('screen-header')).toBeVisible()

    await expect(page.getByTestId('metric-card').first()).toBeVisible({ timeout: 10000 })

    await expect(page.getByTestId('line-chart')).toBeVisible({ timeout: 10000 })
    await expect(page.getByTestId('hub-chart')).toBeVisible()
    await expect(page.getByTestId('bar-chart')).toBeVisible()
    await expect(page.getByTestId('pie-chart')).toBeVisible()
    await expect(page.getByTestId('radar-chart')).toBeVisible()

    const title = await page.title()
    expect(title).toContain('DataBigScreen')

    await page.waitForTimeout(2500)

    await expect(page.getByTestId('page-title')).toBeVisible()
    await expect(page.getByTestId('metric-card').first()).toBeVisible()
    await expect(page.getByTestId('hub-chart')).toBeVisible()
    expect(consoleErrors).toEqual([])
  })
})
