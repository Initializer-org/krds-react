import { useState } from 'react'
import { Masthead } from '@krds.ui/react'

export default function MastheadConditional() {
  const [showBanner, setShowBanner] = useState(true)
  return (
    <>
      <label>
        <input type="checkbox" checked={showBanner} onChange={event => setShowBanner(event.target.checked)} />
        실습 환경 안내 표시
      </label>
      {showBanner && <Masthead text="교육용 화면입니다. 실제 개인정보를 입력하지 마세요." />}
    </>
  )
}
