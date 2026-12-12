/** 빌드한 문서에서 모바일 너비와 질문 공유 링크를 실제 Chromium으로 검사한다. */
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { serve } from 'vitepress'

const dist = 'docs/.vitepress/dist'
const files = globSync('{components,guide}/*.html', { cwd: dist }).sort()
assert(files.length, '문서를 먼저 빌드하세요.')
const server = await serve({ root: 'docs', port: 0 })
const origin = `http://localhost:${server.server.address().port}`
const failures = []
let browser
try {
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  page.setDefaultTimeout(10_000)
  page.on('pageerror', error => failures.push(`${page.url()} ${error.message}`))
  await page.goto(origin)
  assert.equal(await page.locator('main h1').count(), 1, '홈 본문 영역 오류')
  const playground = `${origin}/playground`
  const initial = await browser.newPage({ javaScriptEnabled: false, viewport: page.viewportSize() })
  await initial.goto(playground)
  const title = (await initial.locator('h1').innerText()).trim()
  await initial.close()
  await page.goto(playground, { waitUntil: 'networkidle' })
  assert.equal((await page.locator('h1').innerText()).trim(), title, '플레이그라운드 제목이 렌더링 후 바뀜')
  for (const file of files) {
    const slug = file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')
    const anchor = readFileSync(`${dist}/${file}`, 'utf8').includes('id="implementation"')
    const url = `${origin}/${slug}${anchor ? '#implementation' : ''}`
    try {
      const response = await page.goto(url)
      assert(response?.ok(), '페이지 로드 실패')
      await page.waitForFunction(() => !document.querySelector('main .demo > div:empty'))
      await page.evaluate(async () => {
        await document.fonts.ready
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      })
      const { width, viewport } = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }))
      assert(width <= viewport, `가로 스크롤 발생 (${width}px)`)
      if (['components/button', 'components/input', 'components/side-navigation'].includes(slug)) {
        const fonts = await page.evaluate(() => [...document.fonts].filter(font => font.status === 'loaded').map(font => font.family))
        assert(
          fonts.some(name => name.includes('KRDS Docs')),
          '문서 전용 글꼴 로드 실패'
        )
        assert(!fonts.some(name => name.includes('Pretendard GOV')), '기본 예제에서 원본 글꼴을 중복으로 불러옴')
      }
      if (anchor) {
        // 제목의 ID만 확인하면 예제 삽입 뒤 답변이 화면 아래로 밀리는 문제를 잡을 수 없다.
        await page.waitForFunction(
          () => {
            const heading = document.getElementById('implementation')
            const answer = heading?.nextElementSibling?.getBoundingClientRect()
            return heading && heading.getBoundingClientRect().top >= 0 && answer && answer.top >= 0 && answer.top < window.innerHeight
          },
          null,
          { timeout: 3000 }
        )
      }
    } catch (error) {
      failures.push(`${url} ${error.message}`)
    }
  }

  await page.goto(`${origin}/components/language-switcher`)
  const second = page.locator('main .demo').nth(1)
  const trigger = second.locator('button[aria-controls]')
  await trigger.click()
  assert(
    await trigger.evaluate(button => {
      const list = document.getElementById(button.getAttribute('aria-controls'))
      return list && button.closest('.demo').contains(list) && list.getClientRects().length > 0
    }),
    '언어 선택 버튼의 aria-controls가 다른 목록을 가리킵니다.'
  )

  await page.goto(`${origin}/components/pagination?page=2#implementation`)
  const demo = page.locator('main .demo').last()
  await demo.getByText('민원 조회 결과 2 / 5페이지').waitFor()
  await demo.locator('.page-link').filter({ hasText: '3' }).click()
  await demo.getByText('민원 조회 결과 3 / 5페이지').waitFor()
  assert.equal(new URL(page.url()).searchParams.get('page'), '3')
  await page.goBack()
  await demo.getByText('민원 조회 결과 2 / 5페이지').waitFor()

  assert.equal(failures.length, 0, failures.join('\n'))
  process.stdout.write(`모바일 문서 ${files.length}개 검사 통과\n`)
} finally {
  await browser?.close()
  server.server.close()
}
