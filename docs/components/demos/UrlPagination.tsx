import { useSyncExternalStore } from 'react'
import { Pagination } from '@krds.ui/react'

const totalPages = 5

function readPage() {
  const value = Number(new URLSearchParams(window.location.search).get('page'))
  return Number.isInteger(value) && value >= 1 && value <= totalPages ? value : 1
}

function subscribe(refresh: () => void) {
  window.addEventListener('popstate', refresh)
  window.addEventListener('pagechange', refresh)
  return () => {
    window.removeEventListener('popstate', refresh)
    window.removeEventListener('pagechange', refresh)
  }
}

function changePage(page: number) {
  const url = new URL(window.location.href)
  url.searchParams.set('page', String(page))
  window.history.pushState(window.history.state, '', url)
  // pushState 자체는 popstate를 발생시키지 않습니다.
  window.dispatchEvent(new Event('pagechange'))
}

export default function UrlPagination() {
  const page = useSyncExternalStore(subscribe, readPage, () => 1)
  return (
    <>
      <p role="status">
        민원 조회 결과 {page} / {totalPages}페이지
      </p>
      {/* 기본 링크의 # 이동을 막아 기존 검색 조건과 해시를 유지합니다. */}
      <Pagination currentPage={page} onChange={changePage} totalPages={totalPages} onClick={event => event.preventDefault()} />
    </>
  )
}
