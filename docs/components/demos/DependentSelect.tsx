import { useState } from 'react'
import { Select } from '@krds.ui/react'

const regions = [
  { value: 'seoul', label: '서울', districts: ['종로구', '중구'] },
  { value: 'busan', label: '부산', districts: ['동구', '수영구'] }
]

export default function DependentSelect() {
  const [region, setRegion] = useState('seoul')
  const [district, setDistrict] = useState('')
  const districts = regions.find(item => item.value === region)?.districts ?? []
  return (
    <div className="fieldset">
      <Select
        label="시·도"
        options={regions}
        value={region}
        onChange={value => {
          setRegion(value)
          setDistrict('')
        }}
      />
      <Select
        label="시·군·구"
        value={district}
        onChange={setDistrict}
        options={[{ value: '', label: '선택하세요' }, ...districts.map(label => ({ value: label, label }))]}
      />
    </div>
  )
}
