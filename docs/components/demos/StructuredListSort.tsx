import { useState } from 'react'
import {
  Button,
  StructuredList,
  StructuredListBody,
  StructuredListDescription,
  StructuredListItem,
  StructuredListTitle
} from '@krds.ui/react'

export default function StructuredListSort() {
  const [rows, setRows] = useState([
    { id: 101, title: '전입신고' },
    { id: 102, title: '주민등록표 등본 발급' }
  ])
  return (
    <>
      <Button onClick={() => setRows(current => [...current].reverse())}>순서 뒤집기</Button>
      <StructuredList>
        {rows.map(row => (
          <StructuredListItem key={row.id}>
            <StructuredListBody>
              <StructuredListTitle>{row.title}</StructuredListTitle>
              <StructuredListDescription>신청 번호 {row.id}</StructuredListDescription>
              <label>
                <input type="checkbox" aria-label={row.title + ' 확인'} />
                확인
              </label>
            </StructuredListBody>
          </StructuredListItem>
        ))}
      </StructuredList>
    </>
  )
}
