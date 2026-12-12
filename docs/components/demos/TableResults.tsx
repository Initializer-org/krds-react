import { useState } from 'react'
import { Table, TextInput } from '@krds.ui/react'

export default function TableResults() {
  const [query, setQuery] = useState('')
  const rows = [
    { id: 1, name: '전입신고', status: '접수' },
    { id: 2, name: '여권 재발급', status: '처리 중' }
  ]
  const results = rows.filter(row => row.name.includes(query.trim()))
  return (
    <>
      <TextInput label="민원명으로 찾기" value={query} onChange={setQuery} />
      <Table>
        <Table.Caption>민원 검색 결과</Table.Caption>
        <Table.Thead>
          <Table.Tr>
            <Table.Th scope="col">민원명</Table.Th>
            <Table.Th scope="col">처리 상태</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {results.map(row => (
            <Table.Tr key={row.id}>
              <Table.Td>{row.name}</Table.Td>
              <Table.Td>{row.status}</Table.Td>
            </Table.Tr>
          ))}
          {results.length === 0 && (
            <Table.Tr>
              <Table.Td colSpan={2}>검색 결과가 없습니다.</Table.Td>
            </Table.Tr>
          )}
        </Table.Tbody>
      </Table>
    </>
  )
}
