import { useState } from 'react'
import { Textarea } from '@krds.ui/react'

export default function TextareaRemaining() {
  const limit = 50
  const [value, setValue] = useState('')
  const remaining = limit - value.length
  return (
    <>
      <Textarea label="신청 사유 (50자 이내)" value={value} onChange={setValue} showCount={false} aria-describedby="reason-count" />
      <p id="reason-count" role="status">
        {remaining < 0 ? `${-remaining}자를 줄여 주세요.` : `${remaining}자 남음`}
      </p>
    </>
  )
}
