import { useState } from 'react'
import { Spinner, Button } from '@krds.ui/react'

export default function SpinnerRetry() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'failed' | 'done'>('idle')
  async function lookup() {
    const retry = status === 'failed'
    setStatus('loading')
    await new Promise(resolve => setTimeout(resolve, 800))
    setStatus(retry ? 'done' : 'failed')
  }
  return (
    <>
      <Button disabled={status === 'loading'} onClick={lookup}>
        {status === 'failed' ? '다시 조회' : '조회'}
      </Button>
      {status === 'loading' && <Spinner label="민원 내역 조회 중" />}
      <div role="status">
        {status === 'failed' && '조회하지 못했습니다. 다시 조회해 주세요.'}
        {status === 'done' && '조회 결과 1건, 전입신고 접수 완료'}
      </div>
    </>
  )
}
