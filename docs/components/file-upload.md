# 파일 업로드 File upload

`FileUpload`에 `onFileUpload`로 비동기 전송 함수를 연결하고 `onFilesChange`로 첨부 목록 변경을 받습니다.

## 기본

`title`과 `description`에 서류 이름과 제한을 적고 `maxFiles`, `maxFileSize`, `acceptedFileTypes`를 안내 내용과 맞춥니다. 확장자는 점 없이 소문자로 쓰고 파일당 최대 크기를 바이트로 지정합니다. 제한을 벗어난 파일은 오류로 표시되며 전송 함수가 호출되지 않습니다. 이 예제에서는 목록만 관리합니다.

<div class="demo vp-raw"><ReactDemo name="FileUpload" /></div>

<<< ./demos/FileUpload.tsx

## 비동기 전송과 실패 처리 {#example}

`실패 응답 재현`을 선택한 뒤 PDF를 추가하면 모의 전송이 실패합니다. 오류 항목을 삭제하고 체크를 해제한 다음 다시 선택하세요. 이 예제의 `onFileUpload`는 실제 파일을 전송하지 않습니다.

<div class="demo vp-raw"><ReactDemo name="FileUploadAsync" /></div>

<<< ./demos/FileUploadAsync.tsx

## 파일을 선택하면 첨부가 끝난 건가요? {#usage-tip}

파일 선택과 서버 저장은 별도 단계입니다. 전송 중에는 [스피너](/components/spinner)를 표시하고 서버가 저장을 확인한 파일만 완료로 표시하세요. 실패한 파일은 다시 선택하거나 재시도할 수 있게 합니다.

## React에서 업로드 실패를 어떻게 표시하나요? {#implementation}

`onFileUpload`가 반환한 Promise가 거부되면 해당 파일이 `error` 상태가 됩니다. `fetch`를 쓸 때는 `response.ok`가 거짓인 경우 직접 오류를 던지세요. `onFilesChange`로 변경된 목록을 받습니다.

## API

## FileUpload

<ComponentApi name="FileUpload" />
