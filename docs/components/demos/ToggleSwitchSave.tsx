import { useState } from 'react'
import { ToggleSwitch } from '@krds.ui/react'

export default function ToggleSwitchSave() {
  const [enabled, setEnabled] = useState(false)
  const [fail, setFail] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  async function save(next: boolean) {
    const previous = enabled
    setEnabled(next)
    setSaving(true)
    setMessage('저장 중입니다.')
    await new Promise(resolve => setTimeout(resolve, 800))
    if (fail) setEnabled(previous)
    setMessage(fail ? '저장하지 못해 이전 설정으로 복원했습니다.' : '설정을 저장했습니다.')
    setSaving(false)
  }
  return (
    <>
      <label>
        <input type="checkbox" checked={fail} disabled={saving} onChange={event => setFail(event.target.checked)} />
        저장 실패 재현
      </label>
      <ToggleSwitch label="처리 결과 알림" checked={enabled} onChange={save} disabled={saving} />
      <p role="status">{message}</p>
    </>
  )
}
