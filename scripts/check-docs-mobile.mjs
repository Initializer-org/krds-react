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
  await checkSearch(browser)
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
      if (slug === 'components/breadcrumb') {
        const path = page.getByRole('navigation', { name: '신청 안내 내 현재 위치' })
        assert.equal(await path.getByRole('link').count(), 2)
        const current = path.locator('[aria-current="page"]')
        assert.equal(await current.innerText(), '단계별 신청')
        assert.equal(await current.getAttribute('href'), null)
      }
      if (slug === 'components/side-navigation') {
        const menu = page.getByRole('navigation', { name: '민원 실습 메뉴' })
        assert.equal(await menu.locator('[aria-current="page"]').getAttribute('href'), '/guide/login')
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

// 같은 문서의 개요가 검색돼도 속성 검색은 실제 행으로 이동해야 한다.
async function checkSearch(browser) {
  const search = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  search.setDefaultTimeout(8000)
  search.on('pageerror', error => failures.push(error.message))
  // 테스트 중 사용자의 클립보드를 덮어쓰지 않는다.
  await search.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async value => {
          document.body.dataset.copied = value
        }
      }
    })
  })
  await search.goto(origin, { waitUntil: 'networkidle' })
  await search.locator('.VPNavBarSearchButton:visible').click()
  const input = search.locator('#localsearch-input')
  const first = search.locator('.VPLocalSearchBox .result').first()
  const cases = {
    maxFileSize: 'file-upload#api-file-upload-prop-max-file-size',
    onCalendarOpenChange: 'date-input#api-date-input-prop-on-calendar-open-change',
    closeOnClickOutside: 'language-switcher#api-language-switcher-prop-close-on-click-outside',
    boundaryCount: 'pagination#api-pagination-prop-boundary-count',
    portalContainer: 'modal#api-modal-prop-portal-container',
    showPasswordToggle: 'input#api-text-input-prop-show-password-toggle',
    onAllFilesDelete: 'file-upload#api-file-upload-prop-on-all-files-delete',
    '날짜 입력': 'date-input#',
    날짜입력: 'date-input#',
    '파일 업로드': 'file-upload#',
    파일업로드: 'file-upload#',
    테이블: 'table#',
    페이징: 'pagination#',
    페이지네이션: 'pagination#',
    DatePicker: 'date-input#',
    달력: 'date-input#',
    '브레드 크럼': 'breadcrumb#',
    breadcrumb: 'breadcrumb#',
    'side menu': 'side-navigation#',
    'side navigation': 'side-navigation#',
    사이드바: 'side-navigation#',
    '브레드크럼 ui': 'breadcrumb#',
    'React breadcrumb': 'breadcrumb#',
    closeOnEsc: 'modal#api-modal-prop-close-on-esc'
  }
  for (const [query, target] of Object.entries(cases)) {
    await input.fill('')
    await first.waitFor({ state: 'detached' })
    await input.fill(query)
    await first.waitFor()
    const href = await first.getAttribute('href')
    const expected = '/components/' + target
    assert(target.endsWith('#') ? href.startsWith(expected) : href === expected, `${query} 검색 결과 오류: ${href}`)
  }
  const [slug, id] = cases.closeOnEsc.split('#')
  await first.click()
  const row = search.locator('#' + id)
  await row.waitFor()
  await search.waitForFunction(id => {
    const rect = document.getElementById(id)?.getBoundingClientRect()
    return rect && rect.top >= 60 && rect.top < window.innerHeight
  }, id)
  assert.equal(await search.locator('.doc-markdown').getAttribute('href'), `/ai/components/${slug}.md`)
  assert((await search.locator('meta[property="og:image"]').getAttribute('content')).endsWith(`/og/components/${slug}.png`))
  await row.locator('.api-link').click()
  const copied = `${origin}/components/${slug}?tab=api#${id}`
  assert.equal(await search.locator('body').getAttribute('data-copied'), copied)
  await row.getByText('복사됨').waitFor()
  await search.setViewportSize({ width: 390, height: 844 })
  await search.goto('about:blank')
  await search.goto(copied)
  await search.locator('.doc-tabs[data-enhanced]').waitFor()
  await row.waitFor()
  assert.equal(await search.locator('#doc-tab-api').getAttribute('aria-selected'), 'true')
  assert(await search.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'API 화면 가로 스크롤')
  await search.locator('#doc-tab-overview').click()
  await row.waitFor({ state: 'hidden' })
  assert(!new URL(search.url()).hash, '개요 전환 시 선택된 API 주소가 남음')
  process.stdout.write(`문서 검색 ${Object.keys(cases).length}개와 API 주소 복사·이동 통과\n`)
  await search.close()
}
