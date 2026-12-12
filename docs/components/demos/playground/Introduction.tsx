import { useEffect, useRef, useState } from 'react'
import { Button } from '@krds.ui/react'
import { introductions } from './PlaygroundHeader'

const slides = [
  {
    title: '민원 신청 연습',
    text: '필수 항목을 비워 두고 신청하면 오류 안내와 포커스 이동을 확인할 수 있습니다.',
    href: '#pg-form',
    link: '신청서 작성하기'
  },
  {
    title: '처리 상태 확인',
    text: '접수부터 완료까지 단계별 표시와 목록을 불러오는 과정을 살펴보세요.',
    href: '#pg-feedback',
    link: '피드백 체험하기'
  },
  {
    title: '처음 사용하는 분께',
    text: '따라하기 가이드와 도움 패널에서 신청서 작성 순서를 확인하세요.',
    href: '#pg-help',
    link: '도움말 보기'
  }
]

function Listen({ text, language }: { text: string; language: string }) {
  const [reading, setReading] = useState(false)
  const [failed, setFailed] = useState(false)
  const speech = useRef<SpeechSynthesisUtterance | null>(null)
  const stop = () => {
    if (!speech.current) return
    speech.current.onend = speech.current.onerror = null
    speech.current = null
    window.speechSynthesis.cancel()
  }
  useEffect(() => stop, [])
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return null
  const toggle = () => {
    if (reading) {
      stop()
      setReading(false)
      return
    }
    const message = new SpeechSynthesisUtterance(text)
    message.lang = language
    message.onend = () => {
      speech.current = null
      setReading(false)
    }
    message.onerror = () => {
      speech.current = null
      setReading(false)
      setFailed(true)
    }
    speech.current = message
    setFailed(false)
    setReading(true)
    window.speechSynthesis.speak(message)
  }
  return (
    <div>
      <Button variant="tertiary" size="small" onClick={toggle}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          {reading ? (
            <rect x="5" y="5" width="14" height="14" rx="2" />
          ) : (
            <>
              <path d="M3 9h4l6-5v16l-6-5H3z" />
              <path d="M16 8q4 4 0 8m3-11q7 7 0 14" stroke="currentColor" strokeWidth="1.7" fill="none" />
            </>
          )}
        </svg>
        {reading ? '읽기 중지' : '안내 듣기'}
      </Button>
      {failed && <p role="status">이 기기에서 선택한 언어를 읽을 수 없습니다.</p>}
    </div>
  )
}

export default function Introduction({ language }: { language: string }) {
  const [index, setIndex] = useState(0)
  const { title, intro, notice } = introductions.find(item => item.value === language)!
  const slide = slides[index]
  return (
    <>
      <div className="pg-title-row">
        <h1 className="pg-title" lang={language}>
          {title}
        </h1>
        <Listen key={language} text={`${intro} ${notice}`} language={language} />
      </div>
      <div lang={language} aria-live="polite" className="pg-intro">
        <p>{intro}</p>
        <p>{notice}</p>
      </div>
      <section className="pg-notice" aria-label="체험 안내" aria-roledescription="슬라이드">
        <div aria-live="polite" aria-atomic="true">
          <h2>{slide.title}</h2>
          <p>{slide.text}</p>
          <a href={slide.href}>
            {slide.link}
            <i className="svg-icon ico-angle right" aria-hidden="true" />
          </a>
        </div>
        <div className="pg-row">
          <button type="button" aria-label="이전 안내" onClick={() => setIndex((index + slides.length - 1) % slides.length)}>
            <i className="svg-icon ico-angle left" />
          </button>
          <span>
            {index + 1} / {slides.length}
          </span>
          <button type="button" aria-label="다음 안내" onClick={() => setIndex((index + 1) % slides.length)}>
            <i className="svg-icon ico-angle right" />
          </button>
        </div>
      </section>
    </>
  )
}
