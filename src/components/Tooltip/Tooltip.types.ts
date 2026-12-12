import { ReactNode } from 'react'
export interface TooltipProps {
  children: ReactNode
  /** 트리거에 연결할 짧은 도움말 */
  text: string
  /** 도움말의 배치와 상자 모양 */
  variant?: 'horizontal' | 'vertical' | 'box'
  /** 최상위 요소에 추가할 CSS 클래스 */
  className?: string
}
