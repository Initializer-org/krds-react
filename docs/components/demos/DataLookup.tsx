import { useState } from 'react'
import {
  Button,
  Pagination,
  Spinner,
  StructuredList,
  StructuredListBody,
  StructuredListDescription,
  StructuredListItem,
  StructuredListTitle,
  Table,
  TextInput
} from '@krds.ui/react'

async function findServices(query: string, fail: boolean) {
  await new Promise(resolve => setTimeout(resolve, 500))
  if (fail) throw new Error('모의 통신 오류')
  return [
    { name: '등본 발급', method: '온라인' },
    { name: '전입신고', method: '온라인 또는 방문' },
    { name: '여권 재발급', method: '방문' }
  ].filter(row => row.name.includes(query.trim()))
}

export default function DataLookup() {
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState<{ name: string; method: string }[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [page, setPage] = useState(1)
  const [cards, setCards] = useState(false)
  const size = 2
  const pages = Math.ceil(rows.length / size)
  const items = rows.slice((page - 1) * size, page * size)
  const pending = status === 'loading'

  async function search(fail = false) {
    if (pending) return
    setPage(1)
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
    <>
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
      </form>
      {rows.length > 0 && (
        <>
          <Button type="button" variant="secondary" onClick={() => setCards(!cards)}>
            {cards ? '표로 보기' : '카드로 보기'}
          </Button>
          {cards ? (
            <StructuredList>
              {items.map(item => (
                <StructuredListItem key={item.name}>
                  <StructuredListBody>
                    <StructuredListTitle>{item.name}</StructuredListTitle>
                    <StructuredListDescription>{item.method}</StructuredListDescription>
                  </StructuredListBody>
                </StructuredListItem>
              ))}
            </StructuredList>
          ) : (
            <Table>
              <Table.Caption>조회한 민원과 신청 방법</Table.Caption>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th scope="col">민원명</Table.Th>
                  <Table.Th scope="col">신청 방법</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {items.map(item => (
                  <Table.Tr key={item.name}>
                    <Table.Td>{item.name}</Table.Td>
                    <Table.Td>{item.method}</Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          )}
          {pages > 1 && <Pagination currentPage={page} totalPages={pages} onChange={setPage} />}
        </>
      )}
    </>
  )
}
