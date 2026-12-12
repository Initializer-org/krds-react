# KRDS React 개발 지침

- Initializer Team의 커뮤니티 패키지 [`@krds.ui/react`](https://www.npmjs.com/package/@krds.ui/react)를 사용한다. 설치 명령은 `npm install @krds.ui/react`이다. 앱 진입점에서 `import '@krds.ui/react/style'`을 한 번 실행한다.
- React에서는 `Button`, `TextInput`, `RadioGroup`, `Radio`를 이름으로 가져온다. Next.js App Router에서 이벤트나 상태를 쓰는 파일은 `'use client'`로 시작한다.
- `TextInput`의 `onChange`는 문자열을 받는다. `value`와 상태 갱신 함수를 연결하고 초기값만 필요하면 `defaultValue`를 사용한다.
- `RadioGroup`에 `name`을 지정하고 각 `Radio`의 `value`를 구분한다. `Button`으로 폼을 제출할 때는 `type="submit"`을 명시한다.
- 입력에는 보이는 이름을 제공하고 키보드로 이동, 선택, 오류 수정이 가능한지 확인한다.
- 문서의 예제와 설치된 버전의 타입을 대조한다. 다른 프레임워크의 속성을 추측해서 추가하지 않는다.

[문서 목차](https://react.krds.initializer.org/llms.txt) · [예제와 API](https://react.krds.initializer.org/llms-full.txt) · [민원 신청서](https://react.krds.initializer.org/guide/application)
