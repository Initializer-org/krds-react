import { useState } from 'react'
import { Badge, Button } from '@krds.ui/react'

export default function BadgeCount() {
  const [count, setCount] = useState(3)
  return (
    <>
      <p role="status">
        {count > 0 ? (
          <>
            읽지 않은 알림 <Badge rounded>{count}</Badge>건
          </>
        ) : (
          '모든 알림을 읽었습니다.'
        )}
      </p>
      <Button onClick={() => setCount(n => Math.max(0, n - 1))} disabled={!count}>
        한 건 읽기
      </Button>
      <Button onClick={() => setCount(3)} variant="tertiary">
        초기화
      </Button>
    </>
  )
}
