import { default as React, PropsWithChildren } from 'react'
export type ModalSize = 'sm' | 'md' | 'lg'
export type ModalVariant = 'default' | 'bottom-sheet'
export interface ModalRootProps extends PropsWithChildren {
  /** 외부에서 제어하는 열림 상태 */
  open?: boolean
  /** 열림 상태를 직접 관리하지 않을 때의 초기값 */
  defaultOpen?: boolean
  /** 열거나 닫을 때 다음 열림 상태를 전달하는 함수 */
  onOpenChange?: (open: boolean) => void
  /** 대화 상자 크기 */
  size?: ModalSize
  /** 기본 대화 상자 또는 하단 시트로 표시하는 방식 */
  variant?: ModalVariant
  /** Esc 키를 누르면 닫을지 여부 */
  closeOnEsc?: boolean
  /** 배경을 클릭하면 닫을지 여부 */
  closeOnOverlayClick?: boolean
  /** 대화 상자를 포털로 렌더링할지 여부 */
  usePortal?: boolean
  /** 포털을 삽입할 대상 요소 또는 요소 ID */
  portalContainer?: string | HTMLElement
}
export type ModalTriggerProps = React.ComponentProps<'button'> & {
  asChild?: boolean
}
export type ModalOverlayProps = React.ComponentProps<'div'>
export type ModalContentProps = React.ComponentProps<'div'>
export type ModalHeaderProps = React.ComponentProps<'div'> & {
  title?: React.ReactNode
  titleId?: string
}
export type ModalBodyProps = React.ComponentProps<'div'> & {
  descriptionId?: string
}
export type ModalFooterProps = React.ComponentProps<'div'>
export type ModalCloseProps = React.ComponentProps<'button'> & {
  asChild?: boolean
}
