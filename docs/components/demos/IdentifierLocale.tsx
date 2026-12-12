import { useState } from 'react'
import { Identifier, Button } from '@krds.ui/react'

export default function IdentifierLocale() {
  const [english, setEnglish] = useState(false)
  return (
    <>
      <Button onClick={() => setEnglish(!english)}>{english ? '한국어로 보기' : '영어로 보기'}</Button>
      <div lang={english ? 'en' : 'ko'}>
        <Identifier
          logoAlt={english ? 'Practice Center' : '민원 실습센터'}
          text={english ? 'This demo is operated by the Practice Center.' : '민원 실습센터에서 운영하는 교육용 서비스입니다.'}
        />
      </div>
    </>
  )
}
