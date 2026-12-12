import { HTMLAttributes } from 'react'
export interface MastheadProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** 공식 배너에 표시할 정부 서비스 안내 문구 */
  text: string
  /** 최상위 요소에 추가할 CSS 클래스 */
  className?: string
}
