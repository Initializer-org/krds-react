import { useState } from 'react'
import { ContextualHelp } from '@krds.ui/react'

export default function ContextualHelpFields() {
  const [active, setActive] = useState<string>()
  const fields = [
    { id: 'purpose', label: '발급 용도', hint: '서류를 사용할 목적을 선택하세요.' },
    { id: 'recipient', label: '제출처', hint: '서류를 받을 기관의 정식 명칭을 적으세요.' }
  ]
  return (
    <>
      {fields.map(({ id, label, hint }) => (
        <ContextualHelp
          key={id}
          label={label}
          title={label}
          open={active === id}
          onOpenChange={open => setActive(current => (open ? id : current === id ? undefined : current))}
        >
          {hint}
        </ContextualHelp>
      ))}
    </>
  )
}
