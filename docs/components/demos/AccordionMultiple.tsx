import { useState } from 'react'
import { Accordion, Button } from '@krds.ui/react'

export default function AccordionMultiple() {
  const [open, setOpen] = useState<string[]>(['online'])
  return (
    <>
      <Button onClick={() => setOpen([])} disabled={open.length === 0}>
        전체 접기
      </Button>
      <Accordion allowMultiple value={open} onChange={setOpen}>
        <Accordion.Item value="online">
          <Accordion.Header>온라인으로 어떻게 신청하나요?</Accordion.Header>
          <Accordion.Panel>로그인 후 신청서에 발급 용도와 수령 방법을 입력합니다.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="visit">
          <Accordion.Header>방문 접수 시 무엇을 준비하나요?</Accordion.Header>
          <Accordion.Panel>신분증과 작성한 신청서를 준비합니다.</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </>
  )
}
