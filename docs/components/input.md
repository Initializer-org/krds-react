# 텍스트 입력 필드 Text input

`TextInput`의 `value`와 `onChange`를 연결하면 한 줄 입력을 React 상태에 저장하고 `error`로 검증 결과를 표시할 수 있습니다.

## 기본

`label`에 항목 이름을 넣습니다. `onChange`는 입력 문자열을 직접 전달하므로 `onChange={setName}`처럼 상태 갱신 함수를 넘깁니다.

<div class="demo vp-raw"><ReactDemo name="TextInput" /></div>

<<< ./demos/TextInput.tsx

## 입력 예시를 레이블 대신 써도 되나요? {#usage-tip}

예시 문구는 입력을 시작하면 사라지므로 필드 이름은 계속 보이게 합니다. 줄바꿈이 필요한 문의 내용은 [텍스트 영역](/components/textarea)에 받습니다.

[민원 신청서에서 본인확인 수단 선택과 입력 검증 연결하기](/guide/application)

## API

## TextInput

<ComponentApi name="TextInput" />
