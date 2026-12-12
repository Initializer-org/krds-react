import { ComponentPropsWithRef, ReactNode } from 'react'
export interface FooterQuickLink {
  title: string
  onClick?: () => void
}
export interface FooterContact {
  title: string
  description: string
}
export interface FooterLinkBase {
  href: string
  target?: '_blank' | '_self' | '_parent' | '_top'
  rel?: string
}
export interface FooterLink extends FooterLinkBase {
  text: string
}
export interface FooterSocialLink extends FooterLinkBase {
  platform: string
  icon?: ReactNode
  label?: string
}
export interface FooterBottomLink extends FooterLinkBase {
  text: string
  isHighlighted?: boolean
}
export interface FooterLogo {
  src?: string
  alt: string
  width?: number | string
  height?: number | string
  href?: string
  target?: '_blank' | '_self' | '_parent' | '_top'
}
export interface FooterIdentifier {
  logo?: FooterLogo
  text: string
}
export interface FooterProps extends Omit<ComponentPropsWithRef<'footer'>, 'children'> {
  /** 상단 바로가기 제목과 클릭 동작 목록 */
  quickLinks?: FooterQuickLink[]
  /** 운영기관 주소 */
  address?: string
  /** 부서명과 연락처 설명 목록 */
  contacts?: FooterContact[]
  /** 기관 안내 등 주요 링크 목록 */
  links?: FooterLink[]
  /** 소셜 미디어별 주소와 아이콘, 레이블 */
  socialLinks?: FooterSocialLink[]
  /** 정책과 이용 약관 등 하단 링크 목록 */
  bottomLinks?: FooterBottomLink[]
  /** 기관 로고 이미지와 대체 텍스트, 이동 주소 */
  logo?: FooterLogo
  /** 저작권 안내 문구 */
  copyright?: string
  /** 하단에 표시할 운영기관 안내 문구 */
  identifierText?: string
  /** 운영기관 식별 영역의 로고와 문구 */
  identifier?: FooterIdentifier
  /** 개별 링크에 target이 없을 때 사용할 기본 열기 방식 */
  defaultLinkTarget?: '_blank' | '_self'
  /** 상단 바로가기 영역을 숨길지 여부 */
  hideQuickLinks?: boolean
  /** 운영기관 식별 영역을 숨길지 여부 */
  hideIdentifier?: boolean
}
export interface FooterMainContentProps {
  logo?: FooterLogo
  address?: string
  contacts?: FooterContact[]
  links?: FooterLink[]
  socialLinks?: FooterSocialLink[]
  defaultLinkTarget?: '_blank' | '_self'
}
export interface FooterBottomProps {
  bottomLinks?: FooterBottomLink[]
  copyright?: string
  identifierText?: string
  identifier?: FooterIdentifier
  defaultLinkTarget?: '_blank' | '_self'
  hideIdentifier?: boolean
}
