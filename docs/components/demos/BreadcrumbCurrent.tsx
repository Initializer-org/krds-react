import { Breadcrumb } from '@krds.ui/react'

export default function BreadcrumbCurrent() {
  return (
    <Breadcrumb
      ariaLabel="신청 안내 내 현재 위치"
      items={[
        { text: '홈', href: '/' },
        { text: '시작하기', href: '/guide/getting-started' },
        { text: '단계별 신청', href: '/guide/multi-step', disabled: true }
      ]}
    />
  )
}
