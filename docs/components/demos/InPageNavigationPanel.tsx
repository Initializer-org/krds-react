import { useRef } from 'react'
import { InPageNavigation } from '@krds.ui/react'

export default function InPageNavigationPanel() {
  const panel = useRef<HTMLDivElement>(null)
  return (
    <>
      <InPageNavigation
        title="신청서 목차"
        scrollContainerRef={panel}
        items={[
          { label: '신청인', href: '#applicant' },
          { label: '수령 방법', href: '#delivery' }
        ]}
      />
      <div ref={panel} role="region" aria-label="신청서 작성 안내" tabIndex={0} style={{ height: 180, overflowY: 'auto' }}>
        <section id="applicant" style={{ minHeight: 180 }}>
          <h2 className="sec-tit">신청인</h2>
          <p>인증한 이름과 연락처를 확인합니다.</p>
        </section>
        <section id="delivery" style={{ minHeight: 180 }}>
          <h2 className="sec-tit">수령 방법</h2>
          <p>온라인 발급 또는 방문 수령을 선택합니다.</p>
        </section>
      </div>
    </>
  )
}
