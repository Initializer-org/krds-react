'use client'

import { useState } from 'react'
import { Button, Radio, RadioGroup, TextInput } from '@krds.ui/react'

export default function Application() {
  const [name, setName] = useState('')
  const [method, setMethod] = useState('')
  const [review, setReview] = useState('')

  function check() {
    if (!name.trim()) setReview('신청인 이름을 입력하세요.')
    else if (!method) setReview('본인확인 수단을 선택하세요.')
    else setReview(`${name.trim()} 님이 선택한 수단은 ${method}입니다.`)
  }

  return (
    <form
      className="fieldset"
      onChange={() => setReview('')}
      onSubmit={event => {
        event.preventDefault()
        check()
      }}
    >
      <TextInput label="신청인 이름" value={name} onChange={setName} />
      <fieldset>
        <legend>본인확인 수단</legend>
        <RadioGroup name="method" value={method} onChange={setMethod}>
          <Radio value="휴대폰 인증">휴대폰 인증</Radio>
          <Radio value="간편인증">간편인증</Radio>
        </RadioGroup>
      </fieldset>
      <Button type="submit">입력 내용 확인</Button>
      <p role="status">{review}</p>
    </form>
  )
}
