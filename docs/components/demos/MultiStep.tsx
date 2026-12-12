import { useState } from 'react'
import { Button, StepIndicator, TextInput } from '@krds.ui/react'

const steps = ['입력', '확인', '완료'].map((title, index) => ({ step: `${index + 1}단계`, title }))

export default function MultiStep() {
  const [step, setStep] = useState(0)
  const [purpose, setPurpose] = useState('')
  const [error, setError] = useState('')

  return (
    <div className="fieldset">
      <StepIndicator currentStep={step} steps={steps} />
      {step === 0 && (
        <TextInput
          label="발급 용도"
          value={purpose}
          error={error}
          onChange={value => {
            setPurpose(value)
            setError('')
          }}
        />
      )}
      <p role="status">
        {step === 1 && `발급 용도는 ${purpose.trim()}입니다. 이대로 진행할까요?`}
        {step === 2 && '신청 실습이 끝났습니다.'}
      </p>
      <div>
        {step === 1 && (
          <Button variant="secondary" onClick={() => setStep(0)}>
            이전
          </Button>
        )}
        <Button
          onClick={() => {
            if (step === 0 && !purpose.trim()) return setError('발급 용도를 입력하세요.')
            if (step === 2) setPurpose('')
            setStep(step === 2 ? 0 : step + 1)
          }}
        >
          {['다음', '신청 확인', '다시 시작'][step]}
        </Button>
      </div>
    </div>
  )
}
