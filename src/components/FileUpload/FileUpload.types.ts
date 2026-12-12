import { ComponentPropsWithRef, ReactNode } from 'react'
export type FileUploadSize = 'small' | 'medium' | 'large'
export interface FileItem {
  id: string
  name: string
  size: number
  type: string
  status: 'ready' | 'uploading' | 'completed' | 'error'
  errorMessage?: string
  onDownload?: () => void
  onPreview?: () => void
  deletable?: boolean
}
export interface FileUploadProps extends Omit<ComponentPropsWithRef<'div'>, 'onChange'> {
  /** 첨부할 서류의 이름 */
  title?: string
  /** 허용 형식과 용량 안내 문구. 검증에는 별도 제한 속성이 필요합니다 */
  description?: string
  /** 파일을 놓거나 선택하는 영역의 안내 문구 */
  uploadText?: string
  /** 오류 항목을 포함해 목록에 추가할 수 있는 최대 파일 수 */
  maxFiles?: number
  /** 파일 하나의 최대 바이트 수. 지정한 크기까지 허용합니다 */
  maxFileSize?: number
  /** 점 없는 소문자 확장자 배열. 예를 들어 pdf, jpg, png */
  acceptedFileTypes?: string[]
  /** 외부에서 관리하는 첨부 목록과 처리 상태 */
  files?: FileItem[]
  /** 추가 또는 삭제 후 전체 파일 목록을 받는 함수 */
  onFilesChange?: (files: FileItem[]) => void
  /** 검증을 통과한 파일을 전송하는 비동기 함수. 거부된 Promise는 실패로 표시합니다 */
  onFileUpload?: (file: File) => Promise<void>
  /** 개별 삭제 시 삭제할 파일의 ID를 받는 함수 */
  onFileDelete?: (fileId: string) => void
  /** 전체 삭제 시 호출할 함수 */
  onAllFilesDelete?: () => void
  /** 첨부 기능을 비활성화할지 여부 */
  disabled?: boolean
  /** 첨부 목록에서 파일 삭제를 허용할지 여부 */
  allowDelete?: boolean
  /** 최상위 요소에 추가할 CSS 클래스 */
  className?: string
  children?: ReactNode
}
