import { SkipLink } from '@krds.ui/react'

export default function SkipLinkFocus() {
  return (
    <>
      <SkipLink targetId="application-status">조회 결과로 건너뛰기</SkipLink>
      <nav aria-label="민원 바로가기">
        <a href="/guide/login">로그인</a> <a href="/guide/multi-step">신청하기</a>
      </nav>
      <main id="application-status" tabIndex={-1}>
        <h1>조회 결과</h1>
        <p>주민등록표 등본 발급을 접수했습니다.</p>
        <a href="/guide/data-lookup">신청 내역 보기</a>
      </main>
    </>
  )
}
