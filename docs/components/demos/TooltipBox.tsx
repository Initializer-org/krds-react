import { Tooltip } from '@krds.ui/react'

export default function TooltipBox() {
  return (
    <div>
      신청을 취소할 때는{' '}
      <Tooltip variant="box" text="접수 완료 화면이나 알림에서 확인할 수 있습니다.">
        접수번호
      </Tooltip>
      가 필요합니다.
    </div>
  )
}
