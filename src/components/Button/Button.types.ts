import { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'text' | 'link' | 'icon'
export type ButtonSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
type ButtonOwnProps = {
  /** 버튼 강조 수준과 스타일
   * @default primary
   */
  variant?: ButtonVariant
  /** 버튼 크기
   * @default large
   */
  size?: ButtonSize
  /** 버튼에 표시할 문구나 아이콘 */
  children?: ReactNode
  /** 최상위 요소에 추가할 CSS 클래스
   * @default ''
   */
  className?: string
  /** 버튼의 활성화와 클릭을 막을지 여부
   * @default false
   */
  disabled?: boolean
  /** 보조 기술에 전달할 역할
   * @default button
   */
  role?: string
}
export type ButtonProps<T extends ElementType = 'button'> = ButtonOwnProps & {
  /** 렌더링할 요소 또는 컴포넌트
   * @default button
   */
  as?: T
} & Omit<ComponentPropsWithRef<T>, keyof ButtonOwnProps>
