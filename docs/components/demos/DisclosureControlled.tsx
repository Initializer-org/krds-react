import { useState } from 'react'
import { Button, Disclosure } from '@krds.ui/react'

export default function DisclosureControlled() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button disabled={open} onClick={() => setOpen(true)}>
        방문 준비물 확인
      </Button>
      <Disclosure buttonText="지참 서류" expanded={open} onToggle={setOpen}>
        신분증과 접수번호를 준비해 예약한 창구에 방문하세요.
      </Disclosure>
    </>
  )
}
