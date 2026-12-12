# 스피너 Spinner

`Spinner`의 `label`로 어떤 요청을 기다리는지 알려 주고 요청이 끝나면 결과로 교체합니다.

## 기본

조회 상태가 참일 때만 `<Spinner label="신청 내역 조회 중" />`을 렌더링합니다. 오류가 발생한 경우에도 로딩 상태를 해제합니다.

<div class="demo vp-raw"><ReactDemo name="Spinner" /></div>

<<< ./demos/Spinner.tsx

## 조회 중과 결과 없음을 어떻게 구분하나요? {#usage-tip}

요청이 진행되는 동안만 스피너를 보여 줍니다. 응답이 비었다면 [표](/components/table) 영역에 ‘검색 결과가 없습니다’를, 요청이 실패했다면 재시도 방법을 표시하세요.

## API

## Spinner

<ComponentApi name="Spinner" />
