import { SideNavigation } from '@krds.ui/react'

export default function SideNavigationCurrent({ path = '/guide/login' }: { path?: string }) {
  const pages = [
    { href: '/guide/login', title: '로그인 안내' },
    { href: '/guide/multi-step', title: '단계별 신청' },
    { href: '/guide/data-lookup', title: '신청 내역 조회' }
  ]
  return (
    <SideNavigation aria-label="민원 실습 메뉴">
      <SideNavigation.Title>민원 실습</SideNavigation.Title>
      <SideNavigation.Menu>
        {pages.map(({ href, title }) => {
          const current = path === href
          return (
            <SideNavigation.Item key={href} active={current}>
              <SideNavigation.Link href={href} current={current}>
                {title}
              </SideNavigation.Link>
            </SideNavigation.Item>
          )
        })}
      </SideNavigation.Menu>
    </SideNavigation>
  )
}
