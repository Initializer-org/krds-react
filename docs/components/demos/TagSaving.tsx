import { useState } from 'react'
import { Tag, TagWrap, Button } from '@krds.ui/react'

export default function TagSaving() {
  const initial = ['온라인 신청', '처리 중']
  const [filters, setFilters] = useState(initial)
  const [saving, setSaving] = useState(false)
  async function save() {
    setSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaving(false)
  }
  return (
    <>
      <TagWrap>
        {filters.map(filter => (
          <Tag key={filter} deleteDisabled={saving} onDelete={() => setFilters(list => list.filter(item => item !== filter))}>
            {filter}
          </Tag>
        ))}
      </TagWrap>
      <Button disabled={saving || !filters.length} onClick={save}>
        {saving ? '저장 중' : '조건 저장'}
      </Button>
      <Button variant="tertiary" disabled={saving} onClick={() => setFilters(initial)}>
        초기화
      </Button>
    </>
  )
}
