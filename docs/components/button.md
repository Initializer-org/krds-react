# 버튼 Button

`Button`은 `variant`로 강조 수준을 정하고 `onClick`으로 저장이나 대화 상자 열기 같은 동작을 실행합니다.

## 기본

신청 화면의 최종 행동에 `variant="primary"`를 지정하고 버튼 안에 ‘신청하기’처럼 결과를 알 수 있는 문구를 넣습니다.

<div class="demo vp-raw"><ReactDemo name="Button" /></div>

<<< ./demos/Button.tsx

## 저장 중 중복 제출 방지 {#example}

제출 처리를 폼에 모으고 저장 중에는 버튼을 비활성화합니다. 예제에서는 서버 응답을 타이머로 대신합니다.

<div class="demo vp-raw"><ReactDemo name="ButtonSubmit" /></div>

<<< ./demos/ButtonSubmit.tsx

## 폼에서 취소를 눌렀는데 왜 제출되나요? {#usage-tip}

폼 안에서 제출 외의 동작에는 `type="button"`을 명시하고 제출용 버튼에는 `type="submit"`을 지정하세요. 다른 페이지로 이동할 때는 [링크](/components/link)를 사용합니다.

[민원 신청서에서 본인확인 수단 선택과 입력 검증 연결하기](/guide/application)

## React에서 Enter로도 제출되게 하려면? {#implementation}

`Button`에 `type="submit"`을 주고 폼의 `onSubmit` 한 곳에서 처리합니다. 같은 요청을 버튼의 `onClick`에 또 등록하지 마세요.

[실습에서 확인하기 — 로그인 상태와 오류 처리](/guide/login)

## API

## Button

<ComponentApi name="Button" />
