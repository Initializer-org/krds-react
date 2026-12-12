# 파일 업로드 File upload

`FileUpload`에 `onFileUpload`로 비동기 전송 함수를 연결하고 `onFilesChange`로 첨부 목록 변경을 받습니다.

## 기본

`title`과 `description`에 서류 이름과 제한을 적고 `maxFiles`, `maxFileSize`, `acceptedFileTypes`를 안내 내용과 맞춥니다.

<div class="demo vp-raw"><ReactDemo name="FileUpload" /></div>

<<< ./demos/FileUpload.tsx

## 파일을 선택하면 첨부가 끝난 건가요? {#usage-tip}

파일 선택과 서버 저장은 별도 단계입니다. 전송 중에는 [스피너](/components/spinner)를 표시하고 서버가 저장을 확인한 파일만 완료로 표시하세요. 실패한 파일은 다시 선택하거나 재시도할 수 있게 합니다.

## API

## FileUpload

<ComponentApi name="FileUpload" />
