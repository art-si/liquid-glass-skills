// Optional browser review. From the repository root, run node tests/lab.cjs.
const assert = require('node:assert/strict')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright')

const demo = pathToFileURL(path.resolve(__dirname, '../skills/mobile-liquid-glass/assets/lab.html')).href

async function run(browser, width, height, zoom = 1) {
  const page = await browser.newPage({ viewport: { width, height }, locale: 'en-US', hasTouch: true })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('request', request => {
    if (!request.url().startsWith('file:')) errors.push(request.url())
  })
  try {
    await page.goto(demo)
    if (zoom !== 1) await page.addStyleTag({ content: 'html{font-size:' + zoom * 100 + '%}' })
    const radios = page.getByRole('radio')
    const lens = page.locator('.lens')
    const picker = page.locator('.picker')
    const box = () => radios.evaluateAll(items => items.map(item => {
      const { x, y, width, height } = item.getBoundingClientRect()
      return { x, y, width, height }
    }))
    const start = await box()
    assert.equal(start.length, 3)
    assert.ok(start.every(r => r.width >= 44 && r.height >= 44))
    const checkLayout = async () => {
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      assert.ok(await page.locator('.picker b').evaluateAll(labels => labels.every(label => {
        const r = label.getBoundingClientRect()
        const p = label.closest('label').getBoundingClientRect()
        return r.left >= p.left && r.right <= p.right && r.top >= p.top && r.bottom <= p.bottom
      })))
    }
    const aligned = async index => {
      assert.ok(await radios.nth(index).isChecked())
      assert.equal(await page.locator('html').getAttribute('data-scene'), String(index))
      await lens.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)))
      if (await lens.isVisible()) {
        const current = await radios.nth(index).boundingBox()
        const marker = await lens.boundingBox()
        assert.ok(Math.abs(marker.x - current.x) <= 1 && Math.abs(marker.width - current.width) <= 1)
      }
      await checkLayout()
    }
    await aligned(0)
    const target = start[1]
    await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2)
    await page.mouse.down()
    assert.deepEqual(await box(), start)
    await page.mouse.move(1, 1)
    await page.mouse.up()
    await aligned(0)
    assert.deepEqual(await box(), start)
    await radios.nth(2).tap()
    await radios.nth(1).tap()
    await aligned(1)
    assert.deepEqual(await box(), start)
    await radios.nth(1).press('ArrowRight')
    await aligned(2)
    await page.locator('#language').click()
    assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN')
    assert.equal(await page.getByRole('radio', { name: '暮色' }).count(), 1)
    await aligned(2)
    const open = page.getByRole('button', { name: '显示设置' })
    await open.click()
    await page.locator('#opaque').check()
    await page.locator('#still').check()
    await page.getByRole('button', { name: '完成' }).click()
    assert.ok(await open.evaluate(el => document.activeElement === el))
    assert.equal(await picker.evaluate(el => getComputedStyle(el).backdropFilter), 'none')
    assert.equal(await lens.evaluate(el => getComputedStyle(el).transitionDuration), '0s')
    await radios.first().tap()
    await aligned(0)
    await open.click()
    await page.locator('#opaque').uncheck()
    await page.locator('#still').uncheck()
    await page.keyboard.press('Escape')
    assert.ok(await page.getByRole('dialog').count() === 0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await lens.evaluate(el => getComputedStyle(el).transitionDuration), '0s')
    await page.emulateMedia({ forcedColors: 'active' })
    assert.equal(await picker.evaluate(el => getComputedStyle(el).backdropFilter), 'none')
    await radios.last().tap()
    await aligned(2)
    await page.keyboard.press('ArrowLeft')
    await aligned(1)
    const selected = page.locator('.picker :checked + span')
    assert.equal(await selected.evaluate(el => getComputedStyle(el, '::after').borderTopWidth), '2px')
    assert.equal(await selected.evaluate(el => getComputedStyle(el).outlineStyle), 'dashed')
    assert.deepEqual(errors, [])
    console.log('PASS', width, height, zoom)
  } finally {
    await page.close()
  }
}

async function main() {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || undefined })
  try {
    for (const size of [[320, 568], [375, 812], [440, 932], [755, 348], [1280, 620], [320, 640, 2]]) {
      await run(browser, ...size)
    }
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
