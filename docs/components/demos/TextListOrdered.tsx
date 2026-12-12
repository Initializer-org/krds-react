import { TextList, TextListItem } from '@krds.ui/react'

export default function TextListOrdered() {
  const steps = ['신청인 정보를 입력합니다.', '제출할 서류를 첨부합니다.', '신청 내용을 확인하고 제출합니다.']
  return (
    <TextList type="ordered">
      {steps.map((step, index) => (
        <TextListItem key={step} number={String(index + 1) + '.'}>
          {step}
        </TextListItem>
      ))}
    </TextList>
  )
}
