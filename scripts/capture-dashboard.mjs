import { mkdir } from 'node:fs/promises'
import { stat } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { chromium } from '@playwright/test'

const BASE_URL = process.env.SCREENSHOT_BASE_URL ?? 'http://127.0.0.1:10001/'
const VIEWPORT = { width: 1920, height: 1080 }
const OUTPUT = resolve('docs/screenshots/dashboard-1920x1080.png')
const RENDER_WAIT_MS = 4000

async function ensureDevServerRunning() {
  try {
    const response = await fetch(BASE_URL, { signal: AbortSignal.timeout(5000) })
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }
  } catch {
    console.error('开发服务未启动或无法访问。')
    console.error('请先运行：npm run dev')
    console.error(`然后确认 ${BASE_URL} 可访问。`)
    process.exit(1)
  }
}

async function captureDashboard() {
  await ensureDevServerRunning()
  await mkdir(dirname(OUTPUT), { recursive: true })

  const browser = await chromium.launch({
    headless: true,
    channel: 'msedge',
  })
  const page = await browser.newPage({ viewport: VIEWPORT })
  const consoleErrors = []

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text())
    }
  })

  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 })

  await page.getByTestId('page-title').waitFor({ state: 'visible', timeout: 15000 })
  await page.getByTestId('metric-card').first().waitFor({ state: 'visible', timeout: 15000 })
  await page.getByTestId('hub-chart').waitFor({ state: 'visible', timeout: 15000 })

  const errorBanner = page.locator('.dashboard__status--error')
  if (await errorBanner.isVisible()) {
    const message = await errorBanner.textContent()
    consoleErrors.push(`页面加载失败: ${message?.trim() ?? '未知错误'}`)
  }

  await page.waitForTimeout(RENDER_WAIT_MS)

  await page.screenshot({ path: OUTPUT, fullPage: false })

  const fileStat = await stat(OUTPUT)
  await browser.close()

  console.log(`截图已保存: ${OUTPUT}`)
  console.log(`文件大小: ${(fileStat.size / 1024).toFixed(1)} KB`)
  console.log(`视口尺寸: ${VIEWPORT.width}x${VIEWPORT.height}`)
  console.log(`访问地址: ${BASE_URL}`)

  if (consoleErrors.length > 0) {
    console.error('检测到浏览器 console error:')
    consoleErrors.forEach((err) => console.error(`  - ${err}`))
    process.exit(1)
  }

  console.log('截图完成，未发现 console error。')
}

captureDashboard().catch((error) => {
  console.error('截图失败:', error)
  process.exit(1)
})
