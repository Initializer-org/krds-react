import { Footer, Identifier } from '@krds.ui/react'

export default function FooterContact() {
  return (
    <>
      <Footer
        hideIdentifier
        hideQuickLinks
        address="서울특별시 중구 세종대로 110"
        contacts={[{ title: '민원 상담', description: '평일 오전 9시부터 오후 6시까지' }]}
        links={[{ href: '/guide/faq', text: '자주 묻는 질문' }]}
        copyright="© 민원 실습센터"
      />
      <Identifier text="민원 실습센터가 운영하는 교육용 페이지입니다." />
    </>
  )
}
