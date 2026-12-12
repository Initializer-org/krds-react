import { useState } from 'react'
import { Button, Spinner, TextInput } from '@krds.ui/react'

async function findServices(query: string, fail: boolean) {
  await new Promise(resolve => setTimeout(resolve, 500))
  if (fail) throw new Error('모의 통신 오류')
  return ['등본 발급', '전입신고', '여권 재발급'].filter(name => name.includes(query.trim()))
}

export default function DataLookup() {
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const pending = status === 'loading'

  async function search(fail = false) {
    if (pending) return
    setStatus('loading')
    setRows([])
    try {
      setRows(await findServices(query, fail))
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form
      className="fieldset"
      onSubmit={event => {
        event.preventDefault()
        void search()
      }}
    >
      <TextInput
        label="민원 검색어"
        disabled={pending}
        value={query}
        onChange={value => {
          setQuery(value)
          setRows([])
          setStatus('idle')
        }}
      />
      <div>
        <Button type="submit" disabled={pending}>
          {status === 'error' ? '다시 조회' : '조회'}
        </Button>
        <Button type="button" variant="secondary" disabled={pending} onClick={() => void search(true)}>
          오류 재현
        </Button>
      </div>
      {pending && <Spinner label="민원 조회 중" />}
      <p role="status">
        {status === 'error' && '조회에 실패했습니다. 다시 조회해 주세요.'}
        {status === 'done' && (rows.length ? `검색 결과 ${rows.length}건` : '검색 결과가 없습니다.')}
      </p>
      {rows.length > 0 && (
        <ul>
          {rows.map(name => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      )}
    </form>
  )
}
