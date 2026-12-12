import { useState } from 'react'
import { FileUpload, type FileItem } from '@krds.ui/react'

export default function FileUploadDemo() {
  const [files, setFiles] = useState<FileItem[]>([])
  return (
    <FileUpload
      files={files}
      onFilesChange={setFiles}
      title="증빙 서류 첨부"
      description="PDF, JPG, PNG · 10MB 이하"
      maxFileSize={10 * 1024 * 1024}
      acceptedFileTypes={['pdf', 'jpg', 'jpeg', 'png']}
    />
  )
}
