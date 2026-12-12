import { useState } from 'react'
import { StepIndicator, Button } from '@krds.ui/react'

export default function StepIndicatorControlled() {
  const steps = [
    { step: '1단계', title: '신청인 입력' },
    { step: '2단계', title: '서류 첨부' },
    { step: '3단계', title: '최종 확인' }
  ]
  const [index, setIndex] = useState(0)
  return (
    <>
      <StepIndicator steps={steps} currentStep={index} />
      <Button variant="secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>
        이전
      </Button>
      <Button disabled={index === steps.length - 1} onClick={() => setIndex(index + 1)}>
        다음
      </Button>
    </>
  )
}
