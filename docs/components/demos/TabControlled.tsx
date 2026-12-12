import { useState } from 'react'
import { Button, Tab, TabList, TabPanel, TabTrigger } from '@krds.ui/react'

export default function TabControlled() {
  const [active, setActive] = useState('method')
  return (
    <>
      <Button onClick={() => setActive('documents')}>준비 서류 바로 보기</Button>
      <Tab value={active} onValueChange={setActive}>
        <TabList>
          <TabTrigger value="method">신청 방법</TabTrigger>
          <TabTrigger value="documents">준비 서류</TabTrigger>
        </TabList>
        <TabPanel value="method">방문 일시를 예약합니다.</TabPanel>
        <TabPanel value="documents">신분증과 신청서를 지참합니다.</TabPanel>
      </Tab>
    </>
  )
}
