import { useState } from 'react'
import { Pagination, Table, TextInput } from '@krds.ui/react'

const services = ['전입신고', '등본 발급', '여권 재발급', '납세증명서 발급', '출생신고']
const size = 2

export default function PagedTable() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const results = services.filter(name => name.includes(query.trim()))
  const totalPages = Math.ceil(results.length / size)
  return (
    <div className="fieldset">
      <TextInput
        label="민원명 필터"
        value={query}
        onChange={value => {
          setQuery(value)
          setPage(1)
        }}
      />
      {results.length ? (
        <Table>
          <Table.Caption>민원명 검색 결과</Table.Caption>
          <Table.Thead>
            <Table.Tr>
              <Table.Th scope="col">민원명</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {results.slice((page - 1) * size, page * size).map(name => (
              <Table.Tr key={name}>
                <Table.Td>{name}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      ) : (
        <p role="status">검색 결과가 없습니다.</p>
      )}
      {totalPages > 1 && <Pagination currentPage={page} onChange={setPage} totalPages={totalPages} />}
    </div>
  )
}
