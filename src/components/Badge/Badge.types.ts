import { HTMLAttributes } from 'react'
export type BadgeVariant = 'outline' | 'filled' | 'light'
export type BadgeColor = 'primary' | 'secondary' | 'gray' | 'point' | 'danger' | 'warning' | 'success' | 'information' | 'disabled'
export type BadgeSize = 'small' | 'medium' | 'large'
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'size'> {
  /** 배지의 테두리와 배경 스타일 */
  variant?: BadgeVariant
  /** 상태나 중요도를 나타내는 색상 */
  color?: BadgeColor
  /** 배지 크기 */
  size?: BadgeSize
  /** 숫자 배지용 둥근 모양 적용 여부 */
  rounded?: boolean
  children: React.ReactNode
}
export interface BadgeWrapperProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}
