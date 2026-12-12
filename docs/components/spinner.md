# 스피너 Spinner

`Spinner`의 `label`로 어떤 요청을 기다리는지 알려 주고 요청이 끝나면 결과로 교체합니다.

## 기본

조회 상태가 참일 때만 `<Spinner label="신청 내역 조회 중" />`을 렌더링합니다. 오류가 발생한 경우에도 로딩 상태를 해제합니다.

<div class="demo vp-raw"><ReactDemo name="Spinner" /></div>

<<< ./demos/Spinner.tsx

## 조회 실패 후 다시 시도하기 {#example}

첫 조회에서는 실패를, 재시도에서는 성공을 재현합니다. 요청이 끝나면 스피너를 제거하고 상태 영역에 결과를 알립니다.

<div class="demo vp-raw"><ReactDemo name="SpinnerRetry" /></div>

<<< ./demos/SpinnerRetry.tsx

## 조회 중과 결과 없음을 어떻게 구분하나요? {#usage-tip}

요청이 진행되는 동안만 스피너를 보여 줍니다. 응답이 비었다면 [표](/components/table) 영역에 ‘검색 결과가 없습니다’를, 요청이 실패했다면 재시도 방법을 표시하세요.

## React에서 이전 조회의 로딩 표시가 남지 않게 하려면? {#implementation}

요청 상태가 `loading`일 때만 `Spinner`를 렌더링합니다. 성공, 빈 결과, 실패를 별도 상태로 전환하고 각각 다른 안내를 표시합니다.

[실습에서 확인하기 — 데이터 조회와 재시도](/guide/data-lookup)

## API

## Spinner

<ComponentApi name="Spinner" />
