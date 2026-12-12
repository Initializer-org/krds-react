import { useState } from 'react'
import { Checkbox, FileUpload, type FileItem } from '@krds.ui/react'

export default function FileUploadAsync() {
  const [files, setFiles] = useState<FileItem[]>([])
  const [fail, setFail] = useState(false)
  const [busy, setBusy] = useState(false)

  async function upload(file: File) {
    setBusy(true)
    try {
      // 실제 서비스에서는 서버 요청으로 교체하고 실패 시 오류를 던집니다.
      await new Promise(resolve => setTimeout(resolve, 500))
      if (fail) throw new Error(file.name)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fieldset">
      <Checkbox checked={fail} disabled={busy} onChange={event => setFail(event.target.checked)}>
        실패 응답 재현
      </Checkbox>
      <FileUpload
        title="모의 업로드"
        description="PDF 한 개 · 10MB 이하 · 서버로 전송하지 않습니다."
        acceptedFileTypes={['pdf']}
        maxFiles={1}
        maxFileSize={10 * 1024 * 1024}
        files={files}
        onFilesChange={setFiles}
        onFileUpload={upload}
        disabled={busy}
      />
      <p role="status">
        {busy
          ? '전송 중'
          : files[0]?.status === 'completed'
            ? '모의 전송 완료'
            : files[0]?.status === 'error'
              ? '오류 파일을 삭제한 뒤 다시 선택하세요.'
              : ''}
      </p>
    </div>
  )
}
