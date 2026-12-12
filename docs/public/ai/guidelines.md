# KRDS React 개발 지침

- Initializer Team의 커뮤니티 패키지 [`@krds.ui/react`](https://www.npmjs.com/package/@krds.ui/react)를 사용한다. 설치 명령은 `npm install @krds.ui/react`이다. 앱 진입점에서 `import '@krds.ui/react/style'`을 한 번 실행한다.
- React에서는 `Button`, `TextInput`, `RadioGroup`, `Radio`를 이름으로 가져온다. Next.js App Router에서 이벤트나 상태를 쓰는 파일은 `'use client'`로 시작한다.
- `TextInput`의 `onChange`는 문자열을 받는다. `value`와 상태 갱신 함수를 연결하고 초기값만 필요하면 `defaultValue`를 사용한다.
- `RadioGroup`에 `name`을 지정하고 각 `Radio`의 `value`를 구분한다. `Button`으로 폼을 제출할 때는 `type="submit"`을 명시한다.
- 입력에는 보이는 이름을 제공하고 키보드로 이동, 선택, 오류 수정이 가능한지 확인한다.
- 문서의 예제와 설치된 버전의 타입을 대조한다. 다른 프레임워크의 속성을 추측해서 추가하지 않는다.

[문서 목차](https://react.krds.initializer.org/llms.txt) · [예제와 API](https://react.krds.initializer.org/llms-full.txt) · [민원 신청서](https://react.krds.initializer.org/guide/application)

## 상태와 이벤트

- [TextInput.onChange](https://react.krds.initializer.org/components/input?tab=api#api-text-input-prop-on-change)의 인자는 새 문자열이다. `event.target.value`를 읽으면 입력 도중 오류가 난다. 빈 문자열로 상태를 초기화하고 `value`와 `defaultValue` 중 한 방식만 선택한다.
- [Modal.onOpenChange](https://react.krds.initializer.org/components/modal?tab=api#api-modal-prop-on-open-change)는 다음 열림 상태를 전달한다. 저장 실패 시 입력을 유지하려면 `open`을 부모에서 제어하고 성공한 경우에만 닫는다. 대화 상자의 제목과 닫기 동작을 제공하고 닫은 뒤 초점이 열기 버튼으로 돌아오는지 검사한다.
- 폼 요청 중에는 `pending`을 확인해 중복 제출을 막고 `finally`에서 해제한다. 빈 결과와 네트워크 실패는 별개로 표시한다. [로그인 예제](https://react.krds.initializer.org/guide/login#prevent-duplicate-submit)를 참고한다.

## Next.js와 설치 문제 확인

`npm ls react react-dom @krds.ui/react`로 두 React 패키지 버전을 함께 확인한다. App Router에서 상태와 이벤트는 클라이언트 컴포넌트 안에 두고, 서버에서 최초 렌더에 필요한 데이터만 전달한다. 브라우저 저장소는 `useEffect` 안에서 읽는다. 루트 레이아웃 한 곳에서 스타일을 불러온다. [설치 문제 해결](https://react.krds.initializer.org/guide/getting-started#troubleshooting)과 [입력 필드 원문](https://react.krds.initializer.org/ai/components/input.md)을 근거로 답변에 사용한 속성의 주소를 남긴다.

## 검증 가능한 폼과 모달 예제

첫 예제는 폼 입력과 선택 상태를 검증한다. 두 번째 예제는 첫 저장 실패 후 재시도를 시연한다. 실제 서비스에서는 모의 응답을 저장 요청으로 교체한다.
