import { useState } from 'react'
import { Button, Modal } from '@krds.ui/react'

export default function ModalControlled() {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)

  async function save() {
    if (pending) return
    setPending(true)
    await new Promise(resolve => setTimeout(resolve, 500))
    setPending(false)
    // 첫 요청은 실패하고 재시도는 성공하는 실습입니다.
    if (!failed) setFailed(true)
    else setOpen(false)
  }

  return (
    <Modal
      open={open}
      onOpenChange={next => {
        if (pending) return
        if (next) setFailed(false)
        setOpen(next)
      }}
      closeOnEsc
    >
      <Modal.Trigger>임시 저장</Modal.Trigger>
      <Modal.Content>
        <Modal.Header>
          <Modal.Title>신청서 임시 저장</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p role="status">{pending ? '저장 중' : failed ? '저장에 실패했습니다. 다시 시도하세요.' : '작성한 내용을 저장할까요?'}</p>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close disabled={pending}>취소</Modal.Close>
          <Button disabled={pending} onClick={save}>
            {failed ? '재시도' : '저장'}
          </Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  )
}
