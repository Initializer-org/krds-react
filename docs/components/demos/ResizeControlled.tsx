import { useState } from 'react'
import { Resize, type ResizeScale } from '@krds.ui/react'

const labels = { sm: '작게', md: '보통', lg: '조금 크게', xlg: '크게', xxlg: '가장 크게' }
export default function ResizeControlled() {
  const [scale, setScale] = useState<ResizeScale>('md')
  return (
    <>
      <Resize labels={labels} value={scale} onChange={setScale} />
      <p role="status">현재 화면 크기 {labels[scale]}</p>
    </>
  )
}
