import { useState } from 'react'
import { CriticalAlert, Button } from '@krds.ui/react'

export default function CriticalAlertsResolved() {
  const [services, setServices] = useState(['서류 발급', '결제'])
  const alerts = services.map(service => ({ variant: 'danger' as const, message: service + ' 시스템 점검 중' }))
  return (
    <>
      {alerts.length > 0 ? <CriticalAlert alerts={alerts} /> : <p role="status">모든 서비스를 정상 이용할 수 있습니다.</p>}
      {services.map(service => (
        <Button key={service} onClick={() => setServices(list => list.filter(item => item !== service))}>
          {service} 점검 완료
        </Button>
      ))}
    </>
  )
}
