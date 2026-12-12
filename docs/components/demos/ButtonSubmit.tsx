import { useState } from 'react'
import { Button } from '@krds.ui/react'

export default function ButtonSubmit() {
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const saving = status === 'saving'
  return (
    <form
      onSubmit={async event => {
        event.preventDefault()
        if (saving) return
        setStatus('saving')
        await new Promise(resolve => setTimeout(resolve, 800))
        setStatus('saved')
      }}
    >
      <Button type="submit" disabled={saving}>
        {saving ? '저장 중' : '임시 저장'}
      </Button>
      <p role="status">{status === 'saved' && '신청서를 임시 저장했습니다.'}</p>
    </form>
  )
}
