# 디스클로저 Disclosure

`Disclosure`의 `buttonText`에 펼칠 내용의 이름을 적고 자식 요소로 상세 설명을 전달합니다.

## 기본

버튼이 여러 개라면 ‘자세히 보기’ 대신 ‘문자 안내 대상 보기’처럼 펼칠 내용을 구분합니다.

<div class="demo vp-raw"><ReactDemo name="Disclosure" /></div>

<<< ./demos/Disclosure.tsx

## 외부 버튼으로 준비물 안내 열기 {#example}

접힌 안내를 외부 버튼으로도 열 수 있습니다. 안내에서 직접 접으면 외부 버튼이 다시 활성화됩니다.

<div class="demo vp-raw"><ReactDemo name="DisclosureControlled" /></div>

<<< ./demos/DisclosureControlled.tsx

## 접힌 영역 안에 필수 정보를 넣어도 되나요? {#usage-tip}

접수 기한과 필수 서류는 항상 표시하고 예외 사례만 접어 두세요. 여러 질문을 한 목록으로 묶으려면 [아코디언](/components/accordion)을 사용합니다.

## React에서 외부 버튼으로 설명을 열려면? {#implementation}

`expanded={open}`과 `onToggle={setOpen}`을 전달합니다. 외부 버튼도 같은 `setOpen`을 사용해야 화면과 버튼 상태가 일치합니다.

## API

## Disclosure

<ComponentApi name="Disclosure" />
