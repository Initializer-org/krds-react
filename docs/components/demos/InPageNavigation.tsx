import { InPageNavigation } from '@krds.ui/react'

export default function InPageNavigationDemo() {
  return (
    <>
      <InPageNavigation
        title="이 페이지의 구성"
        items={[
          { href: '#overview', label: '개요' },
          { href: '#process', label: '처리 절차' }
        ]}
      />
      <section id="overview">
        <h2>개요</h2>
        <p>신청할 민원의 자격과 제출 서류를 확인합니다.</p>
      </section>
      <section id="process">
        <h2>처리 절차</h2>
        <p>신청서 작성 후 내용을 확인하고 접수합니다.</p>
      </section>
    </>
  )
}
