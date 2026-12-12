# 맥락적 도움말 Contextual help

`ContextualHelp`의 `title`에 용어를 쓰고 자식 요소에 풀이를 넣어 신청 항목 옆에서 바로 확인하게 합니다.

## 기본

‘발급 용도’처럼 화면의 레이블과 같은 제목을 사용하고 어떤 선택지를 골라야 하는지 예를 듭니다.

<div class="demo vp-raw"><ReactDemo name="ContextualHelp" /></div>

<<< ./demos/ContextualHelp.tsx

## 한 번에 한 가지 도움말 열기 {#example}

열린 도움말의 키 하나만 저장합니다. 다른 필드의 도움말을 열면 이전 설명은 닫힙니다.

<div class="demo vp-raw"><ReactDemo name="ContextualHelpFields" /></div>

<<< ./demos/ContextualHelpFields.tsx

## 입력 조건은 도움말 안에만 넣어도 되나요? {#usage-tip}

필수 형식과 제한은 [입력 필드](/components/input) 근처에 항상 보여 주세요. 용어의 뜻이나 제출 기관을 찾는 방법처럼 필요한 사람만 읽을 내용은 도움말에 넣습니다.

## React에서 하나의 도움말만 열어 두려면? {#implementation}

열린 필드의 ID를 상태로 두고 각각 `open={active === id}`를 전달합니다. `onOpenChange`가 참이면 해당 ID를, 거짓이면 빈 값을 저장합니다.

## API

## ContextualHelp

<ComponentApi name="ContextualHelp" />
