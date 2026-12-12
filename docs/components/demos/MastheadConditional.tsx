import { useState } from 'react'
import { Checkbox, Masthead } from '@krds.ui/react'

export default function MastheadConditional() {
  const [showBanner, setShowBanner] = useState(true)
  return (
    <>
      <Checkbox checked={showBanner} onChange={event => setShowBanner(event.target.checked)}>
        실습 환경 안내 표시
      </Checkbox>
      {showBanner && <Masthead text="교육용 화면입니다. 실제 개인정보를 입력하지 마세요." />}
    </>
  )
}
