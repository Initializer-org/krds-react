import { useState } from 'react'
import { Button, CoachMark } from '@krds.ui/react'

export default function CoachMarkTour() {
  const steps = [
    { title: '민원 선택', description: '신청할 민원을 검색해 선택합니다.' },
    { title: '내용 확인', description: '입력한 연락처와 발급 용도를 확인합니다.' }
  ]
  const [index, setIndex] = useState(0)
  const close = () => setIndex(steps.length)
  if (index === steps.length) return <Button onClick={() => setIndex(0)}>안내 다시 보기</Button>
  return (
    <CoachMark
      {...steps[index]}
      currentStep={index + 1}
      totalSteps={steps.length}
      onSkip={close}
      onPrevious={() => setIndex(index - 1)}
      onNext={() => (index === steps.length - 1 ? close() : setIndex(index + 1))}
    />
  )
}
