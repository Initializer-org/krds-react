import { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
export interface HelpLink {
  label: string
  href: string
  icon?: string
  iconPosition?: 'left' | 'right'
  external?: boolean
}
export interface HelpContent {
  title: string
  description?: ReactNode
  links?: HelpLink[]
}
export interface TutorialStep {
  title: string
  current?: boolean
  steps?: string[]
  content?: ReactNode
}
export interface TutorialPanelContextValue {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  activeTab: 'help' | 'tutorial'
  onTabChange: (tab: 'help' | 'tutorial') => void
}
export interface TutorialPanelRootProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onToggle'> {
  /** 외부에서 제어하는 따라하기 패널의 열림 상태 */
  isOpen?: boolean
  /** 열거나 닫을 때 다음 열림 상태를 전달하는 함수 */
  onOpenChange?: (isOpen: boolean) => void
  /** 현재 표시할 도움말 또는 따라하기 탭 */
  activeTab?: 'help' | 'tutorial'
  /** 처음 열 때 표시할 탭 */
  defaultActiveTab?: 'help' | 'tutorial'
  /** 사용자가 선택한 탭 값을 받는 함수 */
  onTabChange?: (tab: 'help' | 'tutorial') => void
  children: ReactNode
}
export interface TutorialPanelTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode
}
export interface TutorialPanelContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}
export interface TutorialPanelTabContentProps extends HTMLAttributes<HTMLElement> {
  value: 'help' | 'tutorial'
  children: ReactNode
}
export interface TutorialPanelHelpContentProps extends HTMLAttributes<HTMLDivElement> {
  helpContent?: HelpContent
  relatedServices?: HelpContent[]
}
export interface TutorialPanelTutorialContentProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  steps?: TutorialStep[]
  onTutorialStop?: () => void
  stopButtonText?: string
}
export interface TutorialPanelCloseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode
}
