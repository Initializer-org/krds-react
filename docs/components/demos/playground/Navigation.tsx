import { useEffect, useState } from 'react'
import { InPageNavigation, SideNavigation } from '@krds.ui/react'

const sections = [
  { href: '#pg-form', label: '입력·선택' },
  { href: '#pg-feedback', label: '피드백' },
  { href: '#pg-help', label: '도움' },
  { href: '#pg-content', label: '레이아웃 및 표현' },
  { href: '#pg-navigation', label: '탐색·액션' }
]

export function SectionMenu() {
  const [current, setCurrent] = useState(sections[0].href)
  useEffect(() => {
    const header = document.getElementById('krds-header')!
    const wrap = document.getElementById('wrap')!
    const masthead = document.getElementById('krds-masthead')!
    const targets = sections.map(section => document.querySelector(section.href)!)
    const update = () => {
      const threshold = Math.max(header.getBoundingClientRect().height + 40, window.innerHeight * 0.25)
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const index = atBottom ? targets.length - 1 : targets.filter(target => target.getBoundingClientRect().top <= threshold).length - 1
      setCurrent(sections[Math.max(0, index)].href)
    }
    const measure = () => {
      const zoom = Number(getComputedStyle(document.body).zoom) || 1
      wrap.style.setProperty('--pg-header', `${header.offsetHeight}px`)
      wrap.style.setProperty('--pg-banner', `${masthead.offsetHeight}px`)
      wrap.style.setProperty('--pg-height', `${window.innerHeight / zoom}px`)
      update()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    observer.observe(wrap)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <SideNavigation aria-label="플레이그라운드 구성">
      <SideNavigation.Title>플레이그라운드</SideNavigation.Title>
      <SideNavigation.Menu role="list">
        {sections.map(({ href, label }) => (
          <SideNavigation.Item key={href} role="listitem" active={current === href}>
            <SideNavigation.Link
              role="link"
              href={href}
              className={current === href ? 'active selected' : ''}
              aria-current={current === href ? 'location' : undefined}
            >
              {label}
            </SideNavigation.Link>
          </SideNavigation.Item>
        ))}
      </SideNavigation.Menu>
    </SideNavigation>
  )
}

export function CompactMenu() {
  return (
    <InPageNavigation
      items={sections}
      className="pg-contents-menu"
      ref={element => {
        element?.querySelector('nav')?.setAttribute('aria-label', '이 페이지의 구성')
      }}
    />
  )
}
