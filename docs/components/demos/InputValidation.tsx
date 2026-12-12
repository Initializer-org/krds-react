import { useState } from 'react'
import { TextInput, Button } from '@krds.ui/react'

export default function InputValidation() {
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  return (
    <form
      onSubmit={event => {
        event.preventDefault()
        setSubmitted(true)
      }}
    >
      <TextInput
        label="신청인 성명"
        value={name}
        onChange={value => {
          setName(value)
          setSubmitted(false)
        }}
        error={submitted && !name.trim() ? '이름을 입력하세요.' : undefined}
      />
      <Button type="submit">확인</Button>
      <p role="status">{submitted && name.trim() && '이름을 확인했습니다.'}</p>
    </form>
  )
}
