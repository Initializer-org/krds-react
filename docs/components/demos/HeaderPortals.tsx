import { Header } from '@krds.ui/react'

export default function HeaderPortals() {
  const links = [
    { type: 'link' as const, label: '신청서 작성', href: '/guide/application' },
    { type: 'link' as const, label: '신청 내역 조회', href: '/guide/data-lookup' }
  ]
  return (
    <Header id="krds-header" desktopMenuPortalId="apply-desktop" mobileMenuPortalId="krds-header" mobileMenuTriggerPortalId="apply-trigger">
      <Header.Container>
        <Header.Branding logoHref="/" logoAltText="민원 실습센터 홈">
          <Header.Navi>
            <Header.NaviButton.Login href="/guide/login" label="로그인 안내" />
          </Header.Navi>
        </Header.Branding>
      </Header.Container>
      <Header.MainMenu
        desktop={{ items: links }}
        mobile={{ body: { mainItems: [{ label: '민원 서비스', panels: [{ label: '신청과 조회', items: links }] }] } }}
      />
    </Header>
  )
}
