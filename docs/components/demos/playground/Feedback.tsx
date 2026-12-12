import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Badge, Button, CriticalAlerts, Spinner, StepIndicator, Tag, TagWrap } from '@krds.ui/react'

const steps = ['신청', '서류 검토', '처리', '완료'].map((title, i) => ({ step: `${i + 1}단계`, title }))
const conditions = ['서울특별시', '복지', '청년']

function Filters() {
  const [filters, setFilters] = useState(conditions)
  const [removed, setRemoved] = useState('')
  const tags = useRef<HTMLDivElement>(null)
  const undo = useRef<HTMLButtonElement>(null)
  const focusIndex = useRef<number | null>(null)

  useLayoutEffect(() => {
    const buttons = tags.current?.querySelectorAll<HTMLButtonElement>('.btn-delete')
    buttons?.forEach((button, index) => button.setAttribute('aria-label', filters[index] + ' 삭제'))
    const index = focusIndex.current
    if (index === null) return
    focusIndex.current = null
    const next = buttons?.[index] ?? buttons?.[index - 1] ?? undo.current
    next?.focus()
  }, [filters])

  function restore(all = false) {
    const restored = conditions.filter(item => all || item === removed || filters.includes(item))
    focusIndex.current = all ? 0 : restored.indexOf(removed)
    setFilters(restored)
    setRemoved('')
  }

  return (
    <div className="pg-section">
      <h3>검색 조건</h3>
      <p className="pg-hint">태그를 지운 뒤 마지막으로 삭제한 조건을 되돌려 보세요.</p>
      <div className="pg-row">
        {filters.length ? (
          <TagWrap ref={tags}>
            {filters.map((filter, index) => (
              <Tag
                key={filter}
                onDelete={() => {
                  focusIndex.current = index
                  setRemoved(filter)
                  setFilters(filters.filter(item => item !== filter))
                }}
              >
                {filter}
              </Tag>
            ))}
          </TagWrap>
        ) : (
          <span>선택한 조건이 없습니다.</span>
        )}
        <Button variant="text" size="small" disabled={filters.length === conditions.length} onClick={() => restore(true)}>
          전체 복원
        </Button>
      </div>
      {removed && (
        <div className="pg-snackbar">
          <span role="status">‘{removed}’ 조건을 삭제했습니다.</span>
          <Button ref={undo} variant="text" size="small" onClick={() => restore()}>
            되돌리기
          </Button>
        </div>
      )}
    </div>
  )
}

function LoadExample({ count }: { count: number }) {
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  useEffect(() => {
    if (state !== 'loading') return
    const timer = window.setTimeout(() => setState('done'), 1500)
    return () => clearTimeout(timer)
  }, [state])
  return (
    <div className="pg-section">
      <h3>처리 결과 조회</h3>
      <div className="pg-row">
        <Button size="medium" variant="secondary" disabled={state === 'loading'} onClick={() => setState('loading')}>
          처리 결과 불러오기
        </Button>
        {state === 'loading' && <Spinner className="pg-spinner" label="결과 확인 중" />}
      </div>
      <div role="status">
        {state === 'done' && (
          <p className="pg-toast">
            예시 민원 {count}건을 확인했습니다. <a href="#pg-navigation">처리 내역 보기</a>
          </p>
        )}
      </div>
    </div>
  )
}

export default function Feedback({ count }: { count: number }) {
  const [step, setStep] = useState(0)
  return (
    <>
      <CriticalAlerts alerts={[{ variant: 'info', message: '점검 안내 예시입니다. 점검 중에는 신청서를 임시 저장할 수 없습니다.' }]} />
      <div className="pg-section">
        <h3>신청 진행 단계</h3>
        <StepIndicator currentStep={step} steps={steps} />
        <div className="pg-links">
          <Button variant="tertiary" disabled={step === 0} onClick={() => setStep(step - 1)}>
            이전 단계
          </Button>
          <Button disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>
            다음 단계
          </Button>
        </div>
        <div className="pg-row" role="status">
          <p>{`현재 단계: ${step + 1} / ${steps.length}`}</p>
          <Badge color={step === steps.length - 1 ? 'success' : 'information'} variant="light">
            {steps[step].title}
          </Badge>
        </div>
      </div>
      <Filters />
      <LoadExample count={count} />
    </>
  )
}
