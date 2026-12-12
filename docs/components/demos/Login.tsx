import { useState } from 'react'
import { Button, TextInput } from '@krds.ui/react'

export default function Login() {
  const [id, setId] = useState('')
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')

  async function login() {
    if (pending) return
    if (!id.trim()) return setMessage('실습용 아이디를 입력하세요.')
    setPending(true)
    setMessage('계정 확인 중')
    try {
      // 화면 상태를 실습하기 위한 모의 응답입니다.
      await new Promise(resolve => setTimeout(resolve, 500))
      setMessage(id.trim() === 'demo' ? '로그인 실습 완료' : '실습용 아이디 demo를 입력하세요.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      className="fieldset"
      onSubmit={event => {
        event.preventDefault()
        void login()
      }}
    >
      <TextInput
        label="실습용 아이디"
        value={id}
        disabled={pending}
        autoComplete="off"
        onChange={value => {
          setId(value)
          setMessage('')
        }}
      />
      <Button type="submit" disabled={pending}>
        로그인 실습
      </Button>
      <p role="status">{message}</p>
    </form>
  )
}
