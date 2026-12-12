import { HTMLAttributes } from 'react'
import { ButtonProps } from '../Button'
export interface LanguageOption {
  value: string
  label: string
  external?: boolean
  href?: string
}
export interface LanguageSwitcherProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** 현재 선택된 언어 코드 */
  value?: string
  /** 처음 표시할 언어 코드 */
  defaultValue?: string
  /** 선택한 언어 코드와 옵션 객체를 받는 함수 */
  onChange?: (value: string, option: LanguageOption) => void
  /** 언어별 코드와 표시 이름, 선택적인 이동 주소 */
  options?: LanguageOption[]
  /** 최상위 요소에 추가할 CSS 클래스 */
  className?: string
  /** 외부에서 제어하는 열림 상태 */
  open?: boolean
  /** 열림 상태를 직접 관리하지 않을 때의 초기값 */
  defaultOpen?: boolean
  /** 열거나 닫을 때 다음 열림 상태를 전달하는 함수 */
  onOpenChange?: (open: boolean) => void
  /** 메뉴 바깥을 클릭하면 닫을지 여부 */
  closeOnClickOutside?: boolean
}
export interface LanguageSwitcherContextValue {
  menuId: string
  value: string
  onChange: (value: string, option: LanguageOption) => void
  options: LanguageOption[]
  open: boolean
  setOpen: (open: boolean) => void
  buttonRef: React.RefObject<HTMLButtonElement | null>
  itemRefs: React.RefObject<Map<string, HTMLAnchorElement | null>>
}
export interface LanguageSwitcherTriggerProps extends ButtonProps {
  label?: string
}
export type LanguageSwitcherMenuProps = HTMLAttributes<HTMLDivElement>
export type LanguageSwitcherCurrentProps = HTMLAttributes<HTMLDivElement> & {
  label?: string
}
export type LanguageSwitcherOptionListProps = HTMLAttributes<HTMLUListElement>
export type LanguageSwitcherOptionItemProps = HTMLAttributes<HTMLLIElement> & {
  value: string
  label: string
  href?: string
  external?: boolean
}
