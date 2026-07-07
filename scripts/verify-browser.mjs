import { chromium } from '@playwright/test'

async function verifyDashboard() {
  const browser = await chromium.launch({
    channel: 'msedge',
    headless: false,
  })

  const page = await browser.newPage()
  const consoleErrors = []

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text())
    }
  })

  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })

  const title = await page.getByTestId('page-title').textContent()
  const metricCount = await page.getByTestId('metric-card').count()
  const chartCount = await page.locator('[data-testid$="-chart"]').count()

  console.log('=== 浏览器验证结果 ===')
  console.log(`页面标题: ${title}`)
  console.log(`指标卡片数量: ${metricCount}`)
  console.log(`图表容器数量: ${chartCount}`)
  console.log(`控制台错误数: ${consoleErrors.length}`)

  if (consoleErrors.length > 0) {
    console.log('控制台错误:')
    consoleErrors.forEach((err) => console.log(`  - ${err}`))
  }

  await page.screenshot({ path: 'verify-screenshot.png', fullPage: true })
  console.log('截图已保存: verify-screenshot.png')

  await page.waitForTimeout(3000)
  await browser.close()

  if (!title?.includes('如意数据大屏') || metricCount < 1 || chartCount < 1) {
    process.exit(1)
  }
}

verifyDashboard().catch((error) => {
  console.error('验证失败:', error)
  process.exit(1)
})
