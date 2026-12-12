import { useEffect, useRef, useState } from 'react'
import {
  Accordion,
  Button,
  CoachMark,
  ContextualHelp,
  HelpPanel,
  HelpPanelClose,
  HelpPanelContent,
  HelpPanelTrigger,
  HelpSection,
  Tooltip
} from '@krds.ui/react'

const steps = [
  { title: '필수 항목 입력', description: '이름을 입력하고 신청 유형을 선택하세요. 예시에는 가상의 정보를 사용하세요.' },
  { title: '서류 첨부', description: '파일 선택을 누르거나 예시 파일을 끌어 놓으세요. 첨부한 파일은 삭제할 수 있습니다.' },
  { title: '신청 내용 확인', description: '동의 항목을 체크하고 예시 신청하기를 누르세요. 아래 버튼을 누르면 신청서로 이동합니다.' }
]

function Walkthrough() {
  const [step, setStep] = useState<number | null>(null)
  const start = useRef<HTMLButtonElement>(null)
  const guide = useRef<HTMLDivElement>(null)
  const lastStep = step === steps.length - 1
  useEffect(() => {
    const heading = guide.current?.querySelector<HTMLElement>('.coach-tit')
    if (heading) {
      heading.tabIndex = -1
      heading.focus()
    }
  }, [step])
  const end = () => {
    setStep(null)
    start.current?.focus()
  }
  return (
    <div className="pg-section">
      <h3>신청서 작성 따라하기</h3>
      <Button
        ref={start}
        size="medium"
        variant="secondary"
        aria-expanded={step !== null}
        onClick={() => (step === null ? setStep(0) : end())}
      >
        {step === null ? '따라하기 시작' : '따라하기 닫기'}
      </Button>
      {step !== null && (
        <div
          ref={guide}
          className="pg-coach"
          data-last={lastStep}
          onKeyDown={event => {
            if (event.key === 'Escape') end()
          }}
        >
          <h4 className="sr-only">신청서 작성 순서</h4>
          <CoachMark
            title={`${step + 1}단계 : ${steps[step].title}`}
            description={steps[step].description}
            aria-live="polite"
            currentStep={step + 1}
            totalSteps={steps.length}
            onSkip={end}
            onPrevious={() => setStep(step - 1)}
            onNext={() => !lastStep && setStep(step + 1)}
          />
          {lastStep && (
            <Button
              className="pg-coach-finish"
              size="small"
              onClick={() => {
                setStep(null)
                document.getElementById('pg-name')?.focus()
              }}
            >
              신청서 작성하기
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

function ApplicationHelp() {
  const [open, setOpen] = useState(false)
  return (
    <HelpPanel
      isOpen={open}
      onOpenChange={setOpen}
      role="complementary"
      aria-label="신청서 작성 도움말"
      onClick={event => {
        if (event.target === event.currentTarget) setOpen(false)
      }}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <HelpPanelTrigger className="pg-help-trigger" aria-label="신청서 도움말" />
      <HelpPanelContent srOnlyTitle="신청서 작성 도움말">
        <HelpPanelClose>
          접어두기 <i className="svg-icon ico-angle right" aria-hidden="true" />
        </HelpPanelClose>
        <HelpSection title="작성 전 확인하세요">
          <p>이름, 신청 유형, 개인정보 수집·이용 동의는 필수입니다. 실제 개인정보 대신 예시를 사용하세요.</p>
          <p>신청이 되지 않으면 빨간색으로 표시된 항목을 확인하세요. 첨부 파일은 한 개당 10MB까지 선택할 수 있습니다.</p>
          <ul className="link-list">
            <li>
              <a href="/components/file-upload" className="krds-btn small link basic">
                파일 업로드 예제 보기
              </a>
            </li>
            <li>
              <a href="/components/panel" className="krds-btn small link basic">
                도움 패널 문서 보기
              </a>
            </li>
          </ul>
        </HelpSection>
      </HelpPanelContent>
    </HelpPanel>
  )
}

export default function Assistance() {
  return (
    <>
      <h3 className="sr-only">신청서 도움말</h3>
      <div className="pg-row">
        <div>
          <Tooltip className="krds-btn small text" text="예시 화면에서는 본인 인증이나 실제 민원 신청을 진행하지 않습니다.">
            본인 인증 안내
          </Tooltip>
        </div>
        <div className="pg-context">
          수령 방법
          <ContextualHelp title="수령 방법 안내" alignment="center" position="bottom">
            <p>예시 신청서에서 온라인, 우편, 방문 중 한 가지를 선택할 수 있습니다. 실제 서류는 발송되지 않습니다.</p>
          </ContextualHelp>
        </div>
        <ApplicationHelp />
      </div>
      <Walkthrough />
      <div className="pg-section">
        <h3>자주 묻는 질문</h3>
        <Accordion allowMultiple={false}>
          <Accordion.Item value="demo">
            <Accordion.Header aria-level={4}>실제 민원을 신청할 수 있나요?</Accordion.Header>
            <Accordion.Panel>체험용 화면입니다. 입력한 정보와 첨부 파일은 저장하거나 전송하지 않습니다.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="package">
            <Accordion.Header aria-level={4}>어떤 패키지를 설치하나요?</Accordion.Header>
            <Accordion.Panel>
              <code>npm install @krds.ui/react</code>로 설치합니다. <a href="/guide/getting-started">설치와 스타일 설정 보기</a>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </div>
    </>
  )
}
