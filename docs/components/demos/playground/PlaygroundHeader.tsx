import { useCallback, useEffect, useRef, useState } from 'react'
import { Header, LanguageSwitcher, Masthead, Modal, Resize, TextInput } from '@krds.ui/react'
import { componentGroups } from '../../../.vitepress/component-groups'

export const npmUrl = 'https://www.npmjs.com/package/@krds.ui/react'
const guide = { label: '시작하기', href: '/guide/getting-started' }
const npmLink = { label: 'npm 패키지', href: npmUrl, isExternal: true }
const groups = componentGroups.map(group => ({
  label: group.text,
  items: group.pages.map(([label, slug]) => ({ type: 'link' as const, label, href: `/components/${slug}` }))
}))

export const introductions = [
  {
    value: 'ko',
    label: '한국어',
    title: '컴포넌트 플레이그라운드',
    intro: '민원 신청서를 작성하고 처리 단계를 바꿔 보세요. 입력 오류부터 파일 첨부, 도움말까지 한 화면에서 체험할 수 있습니다.',
    notice: '입력한 정보와 첨부 파일은 서버로 전송하지 않습니다.'
  },
  {
    value: 'en',
    label: 'English',
    title: 'Component playground',
    intro: 'Fill in a sample application, attach files and explore the steps in the review process. The examples below are in Korean.',
    notice: 'Your information and files stay in your browser.'
  },
  {
    value: 'zh',
    label: '中文',
    title: '组件体验区',
    intro: '填写模拟申请表、添加附件并查看办理进度。以下示例使用韩语。',
    notice: '您输入的信息和附件不会发送到服务器。'
  },
  {
    value: 'ja',
    label: '日本語',
    title: 'コンポーネント体験',
    intro: '申請フォームの入力、ファイルの添付、手続きの流れを体験できます。以下の例は韓国語です。',
    notice: '入力した情報と添付ファイルはサーバーに送信されません。'
  }
]

const languages = introductions.map(({ value, label }) => ({ value, label }))
const normalize = (text: string) => text.toLowerCase().replace(/[\s-]/g, '')
const pages = groups.flatMap(group => group.items.map(item => ({ ...item, category: group.label })))

// Menu는 aria-label을 DOM으로 전달하지 않으므로 공개 ref로 목록의 이름을 연결한다.
function labelLanguageMenu(menu: HTMLDivElement | null) {
  menu?.setAttribute('aria-label', '플레이그라운드 소개 언어')
}

function ComponentSearch() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const term = normalize(query)
  const results = pages.filter(item => normalize(item.label).includes(term) || normalize(item.category).includes(term))

  return (
    <Modal
      usePortal
      size="md"
      closeOnEsc
      closeOnOverlayClick
      open={open}
      onOpenChange={next => {
        setOpen(next)
        if (!next) setQuery('')
      }}
    >
      <Modal.Trigger asChild>
        <Header.NaviButton.Search label="컴포넌트 찾기" title="컴포넌트 검색" aria-haspopup="dialog" />
      </Modal.Trigger>
      {open && (
        <Modal.Content className="pg-search vp-raw">
          <Modal.Header title="컴포넌트 찾기" />
          <Modal.Body tabIndex={-1}>
            <TextInput
              type="search"
              label="컴포넌트 이름 또는 분류"
              placeholder="예: 버튼, FileUpload, 탐색"
              value={query}
              onChange={setQuery}
            />
            <p role="status">
              {results.length ? `검색 결과 ${results.length}개` : '검색 결과가 없습니다. 다른 이름이나 분류를 입력해 보세요.'}
            </p>
            <ul aria-label="컴포넌트 검색 결과">
              {results.map(item => (
                <li key={item.href}>
                  <a href={item.href}>
                    {item.label}
                    <span>{item.category}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Modal.Body>
          <Modal.Footer>
            <a className="krds-btn medium tertiary" href="/components/">
              전체 컴포넌트 보기
            </a>
          </Modal.Footer>
        </Modal.Content>
      )}
    </Modal>
  )
}

export default function PlaygroundHeader({ language, onLanguage }: { language: string; onLanguage: (value: string) => void }) {
  const [languageOpen, setLanguageOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const openMobileMenu = useCallback(() => setMobileOpen(true), [])
  const closeMobileMenu = useCallback(() => setMobileOpen(false), [])
  const header = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const resize = useRef<HTMLButtonElement>(null)

  // 모바일 분류 링크가 제공하는 열림 상태를 화면 읽기 도구에도 전달한다.
  useEffect(() => {
    if (!mobileOpen) return
    const categories = header.current?.querySelectorAll('#mobile-nav .gnb-sub-trigger.has-depth3')
    if (!categories?.length) return
    const syncExpanded = () => {
      for (const category of categories) {
        category.setAttribute('aria-expanded', String(category.classList.contains('active')))
      }
    }
    syncExpanded()
    const observer = new MutationObserver(syncExpanded)
    for (const category of categories) observer.observe(category, { attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [mobileOpen])

  useEffect(() => {
    const previousZoom = document.body.style.zoom
    // 메뉴 링크로 문서를 옮기면 닫기 전환이 끝나기 전에 헤더가 사라질 수 있다.
    const menuClasses = ['is-gnb-web', 'hasScrollY', 'is-gnb-mobile'].filter(name => !document.body.classList.contains(name))
    return () => {
      document.body.style.zoom = previousZoom
      document.body.classList.remove(...menuClasses)
    }
  }, [])

  return (
    <>
      <Masthead role="region" aria-label="예시 누리집 안내" text="이 누리집은 KRDS React 컴포넌트로 만든 예시 누리집입니다." />
      <Header ref={header} className="sample">
        <Header.Container>
          <Header.Utilities>
            <Header.Utility className="pg-home">
              <a href="/" className="krds-btn small text">
                KRDS React 문서로 돌아가기
              </a>
            </Header.Utility>
            <LanguageSwitcher
              value={language}
              options={languages}
              open={languageOpen}
              onOpenChange={setLanguageOpen}
              onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setLanguageOpen(false)
              }}
              onKeyDownCapture={event => {
                if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
                const options = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[role="option"]'))
                const current = options.indexOf(event.target as HTMLElement)
                if (!languageOpen && (event.key === 'Home' || event.key === 'End')) return
                event.preventDefault()
                setLanguageOpen(true)
                let next = languages.findIndex(item => item.value === language)
                if (event.key === 'Home') next = 0
                else if (event.key === 'End') next = options.length - 1
                else if (current >= 0) next = (current + (event.key === 'ArrowUp' ? -1 : 1) + options.length) % options.length
                requestAnimationFrame(() => options[next]?.focus())
              }}
              onChange={value => {
                onLanguage(value)
                trigger.current?.focus()
              }}
            >
              <LanguageSwitcher.Trigger ref={trigger} label="안내 언어" />
              <LanguageSwitcher.Menu ref={labelLanguageMenu}>
                <LanguageSwitcher.Current label="플레이그라운드 소개 언어" />
                <ul role="presentation" className="drop-list">
                  {languages.map(item => (
                    <LanguageSwitcher.OptionItem key={item.value} role="presentation" {...item} />
                  ))}
                </ul>
              </LanguageSwitcher.Menu>
            </LanguageSwitcher>
            <Header.Utility
              onKeyDown={event => {
                if (event.key === 'Escape' && resize.current?.getAttribute('aria-expanded') === 'true') {
                  resize.current.click()
                  resize.current.focus()
                }
              }}
            >
              <Resize ref={resize} labels={{ sm: '작게', md: '보통', lg: '조금 크게', xlg: '크게', xxlg: '가장 크게' }} />
            </Header.Utility>
          </Header.Utilities>
          <div className="header-branding">
            <h2 className="logo">
              <a className="pg-brand" href="/playground">
                <img src="/logo.svg" alt="" width={48} height={48} />
                <span>KRDS React</span>
              </a>
            </h2>
            <Header.Navi>
              <ComponentSearch />
            </Header.Navi>
          </div>
        </Header.Container>
        <Header.MainMenu
          mobileTriggerProps={{ 'aria-expanded': mobileOpen }}
          onMobileMenuOpen={openMobileMenu}
          onMobileMenuClose={closeMobileMenu}
          desktop={{
            items: [
              { type: 'link', ...guide },
              { type: 'dropdown', label: '컴포넌트', sections: groups.map(group => ({ type: 'menu', ...group })) },
              { type: 'link', ...npmLink }
            ]
          }}
          mobile={{
            header: { utilities: [npmLink] },
            body: {
              mainItems: [
                {
                  label: '시작하기',
                  panels: [
                    {
                      label: '문서',
                      items: [
                        { type: 'link', label: '설치와 사용법', href: guide.href },
                        { type: 'link', label: '컴포넌트 목록', href: '/components/' },
                        { type: 'link', label: '자주 묻는 질문', href: '/guide/faq' }
                      ]
                    }
                  ]
                },
                {
                  label: '컴포넌트',
                  panels: [{ label: '컴포넌트', items: groups.map(group => ({ type: 'depth3', ...group })) }]
                }
              ]
            }
          }}
        />
      </Header>
    </>
  )
}
