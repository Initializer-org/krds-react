import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import {
  Button,
  Checkbox,
  DateInput,
  FileUpload,
  type FileItem,
  Modal,
  Radio,
  RadioGroup,
  Select,
  Textarea,
  TextInput,
  ToggleSwitch
} from '@krds.ui/react'

const initial = { name: '', phone: '', type: '', content: '', receive: 'online', agree: false, notify: true }

function RequestedDate() {
  const input = useRef<HTMLInputElement>(null)
  const returnFocus = useRef(false)
  const [value, setValue] = useState('')
  const [position, setPosition] = useState<'top' | 'bottom'>('bottom')
  // null은 닫힘, 빈 배열은 날짜를 고르기 전이다.
  const [selection, setSelection] = useState<string[] | null>(null)
  const open = selection !== null

  useLayoutEffect(() => {
    const field = input.current?.parentElement
    const calendar = field?.closest('.calendar-conts')?.querySelector<HTMLElement>('.calendar-wrap')
    if (!field || !calendar) return
    if (!open) {
      if (returnFocus.current) field.querySelector<HTMLButtonElement>('.form-btn-datepicker')?.focus()
      returnFocus.current = false
      return
    }
    // KRDS의 bottom은 달력 하단을 입력란 위에 붙이는 배치다.
    const { top, bottom } = field.getBoundingClientRect()
    setPosition(top >= calendar.offsetHeight || top >= window.innerHeight - bottom ? 'bottom' : 'top')

    const closeList = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const button = calendar.querySelector<HTMLButtonElement>('.btn-cal-switch[aria-expanded="true"]')
      if (!button) return
      event.stopPropagation()
      button.click()
      button.focus()
    }
    calendar.addEventListener('keydown', closeList)
    return () => calendar.removeEventListener('keydown', closeList)
  }, [open])

  // DateInput의 value는 확정값으로 유지하고, 달력에서 고르는 중인 날짜만 따로 표시한다.
  useLayoutEffect(() => {
    const table = input.current?.closest('.calendar-conts')?.querySelector('tbody')
    if (!table) return
    const [start, end] = selection ?? []
    const markDays = () => {
      for (const cell of table.querySelectorAll<HTMLTableCellElement>('td[data-date]')) {
        const date = cell.dataset.date
        const button = cell.querySelector('button')
        if (!date || !button) continue
        const selected = !!start && !button.disabled && date >= start && date <= (end ?? start)
        cell.classList.toggle('period', selected)
        cell.classList.toggle('start', selected && date === start)
        cell.classList.toggle('end', selected && date === end)
        button.setAttribute('aria-pressed', String(selected))
      }
    }
    markDays()
    if (!selection) return
    // 연·월 변경 시 같은 셀이 다른 날짜를 표시한다.
    const observer = new MutationObserver(markDays)
    observer.observe(table, { subtree: true, attributeFilter: ['data-date'] })
    return () => observer.disconnect()
  }, [selection])

  function focusSwitch() {
    const option = document.activeElement?.closest('.calendar-select')
    option?.parentElement?.querySelector<HTMLButtonElement>('.btn-cal-switch')?.focus()
  }

  return (
    <DateInput
      ref={input}
      id="pg-date"
      label="희망 처리일"
      size="medium"
      value={value}
      isCalendarOpen={open}
      calendarPosition={position}
      onYearChange={focusSwitch}
      onMonthChange={focusSwitch}
      onFocus={() => setSelection(null)}
      onChange={date => {
        if (!selection) setValue(date)
        else if (selection.length === 1 && date >= selection[0]) setSelection([selection[0], date])
        else setSelection([date])
      }}
      onTodayClick={() => {
        setSelection(days => {
          const today = days?.at(-1)
          return today ? [today, today] : days
        })
      }}
      onCalendarOpenChange={next => {
        returnFocus.current = !next && !!input.current?.closest('.calendar-conts')?.contains(document.activeElement)
        setSelection(next && !open ? [] : null)
      }}
      onCancel={() => {
        returnFocus.current = true
      }}
      onConfirm={() => {
        const [start, end] = selection ?? []
        if (!start) {
          returnFocus.current = false
          return setSelection([])
        }
        setValue(end && end !== start ? start + ' ~ ' + end : start)
        returnFocus.current = true
      }}
    />
  )
}

export default function ApplicationForm() {
  const [form, setForm] = useState(initial)
  const [files, setFiles] = useState<FileItem[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [open, setOpen] = useState(false)
  const [resetKey, setResetKey] = useState(0)
  const invalidFile = files.some(file => file.status === 'error')
  const errors = {
    name: submitted && !form.name.trim() ? '이름을 입력해 주세요.' : '',
    type: submitted && !form.type ? '신청 유형을 선택해 주세요.' : '',
    agree: submitted && !form.agree ? '개인정보 수집·이용에 동의해 주세요.' : ''
  }
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    const missing = !form.name.trim() ? 'pg-name' : !form.type ? 'pg-type' : invalidFile ? 'pg-files' : !form.agree ? 'pg-agree' : ''
    if (missing) {
      const field = event.currentTarget.querySelector<HTMLElement>(`#${missing}`)
      requestAnimationFrame(() => field?.focus())
    } else setOpen(true)
  }
  const reset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFiles([])
    setForm(initial)
    setSubmitted(false)
    setResetKey(key => key + 1)
  }
  return (
    <div className="pg-section">
      <h3>민원 신청서</h3>
      <p className="pg-hint">가상의 이름과 예시 파일로 연습하세요. 필수 항목을 비우면 첫 번째 오류로 이동합니다.</p>
      <form className="pg-stack" noValidate onSubmit={submit} onReset={reset}>
        <div className="form-group">
          <TextInput
            id="pg-name"
            label="이름 (필수)"
            required
            placeholder="홍길동"
            value={form.name}
            onChange={name => setForm({ ...form, name })}
            className={errors.name ? 'is-error' : ''}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'pg-name-error' : undefined}
          />
          {errors.name && (
            <p id="pg-name-error" className="form-hint-invalid">
              {errors.name}
            </p>
          )}
        </div>
        <TextInput
          type="tel"
          label="연락처 (선택)"
          placeholder="010-0000-0000"
          autoComplete="off"
          value={form.phone}
          onChange={phone => setForm({ ...form, phone })}
        />
        <div className="form-group">
          <Select
            size="medium"
            id="pg-type"
            label="신청 유형 (필수)"
            required
            value={form.type}
            onChange={type => setForm({ ...form, type })}
            className={errors.type ? 'is-error' : ''}
            aria-invalid={!!errors.type}
            aria-describedby={errors.type ? 'pg-type-error' : undefined}
            options={[
              { value: '', label: '선택' },
              { value: 'certificate', label: '증명서 발급' },
              { value: 'report', label: '신고' },
              { value: 'proposal', label: '제안·건의' }
            ]}
          />
          {errors.type && (
            <p id="pg-type-error" className="form-hint-invalid">
              {errors.type}
            </p>
          )}
        </div>
        <RequestedDate key={resetKey} />
        <Textarea
          label="신청 내용"
          placeholder="예시 내용을 입력하세요"
          value={form.content}
          onChange={content => setForm({ ...form, content })}
          maxLength={500}
          showCount
          countTotal={500}
        />
        <fieldset>
          <legend className="pg-legend">수령 방법</legend>
          <RadioGroup name="pg-receive" value={form.receive} onChange={receive => setForm({ ...form, receive })}>
            <Radio value="online">온라인</Radio>
            <Radio value="post">우편</Radio>
            <Radio value="visit">방문</Radio>
          </RadioGroup>
        </fieldset>
        <FileUpload
          id="pg-files"
          tabIndex={-1}
          title="증빙 서류 (선택)"
          description="PDF, JPG, PNG 파일을 최대 3개까지 첨부할 수 있습니다. 파일당 10MB 이하이며 서버에 전송되지 않습니다."
          acceptedFileTypes={['pdf', 'jpg', 'jpeg', 'png']}
          maxFiles={3}
          maxFileSize={10 * 1024 * 1024}
          files={files}
          onFilesChange={setFiles}
          aria-describedby={invalidFile ? 'pg-file-error' : undefined}
        >
          {invalidFile && (
            <p id="pg-file-error" role="alert" className="pg-error">
              형식이나 용량이 맞지 않는 파일을 삭제해 주세요.
            </p>
          )}
          {files.length === 3 && <p role="status">파일을 추가하려면 먼저 첨부한 파일을 삭제하세요.</p>}
        </FileUpload>
        <ToggleSwitch size="medium" label="처리 결과 알림 받기" checked={form.notify} onChange={notify => setForm({ ...form, notify })} />
        <div className="form-group">
          <Checkbox
            id="pg-agree"
            required
            label="개인정보 수집·이용 동의 (필수)"
            checked={form.agree}
            onChange={event => setForm({ ...form, agree: event.target.checked })}
            aria-invalid={!!errors.agree}
            aria-describedby={errors.agree ? 'pg-agree-error' : undefined}
          />
          {errors.agree && (
            <p id="pg-agree-error" className="form-hint-invalid">
              {errors.agree}
            </p>
          )}
        </div>
        <div className="pg-row">
          <Button type="reset" variant="tertiary">
            초기화
          </Button>
          <Button type="submit">예시 신청하기</Button>
        </div>
      </form>
      <Modal usePortal closeOnEsc open={open} onOpenChange={setOpen}>
        <Modal.Content>
          <Modal.Header>
            <Modal.Title>예시 신청 완료</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {form.name}님의 입력을 확인했습니다. 첨부 파일은 {files.length}개입니다. 실제 신청이나 정보 전송은 이루어지지 않았습니다.
          </Modal.Body>
          <Modal.Footer>
            <Modal.Close asChild>
              <Button type="button" size="medium">
                닫기
              </Button>
            </Modal.Close>
          </Modal.Footer>
        </Modal.Content>
      </Modal>
    </div>
  )
}
