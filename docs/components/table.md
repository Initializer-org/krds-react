# 표 Table

`Table.Caption`으로 표의 주제를 알리고 `Table.Thead`와 `Table.Tbody`로 열 제목과 신청 내역을 나눕니다.

## 기본

`Table.Tr` 안에서 열 제목은 `<Table.Th scope="col">`, 데이터는 `Table.Td`로 작성해 각 값의 의미를 구분합니다.

<div class="demo vp-raw"><ReactDemo name="Table" /></div>

<<< ./demos/Table.tsx

## 조회 결과와 빈 행 처리 {#example}

검색어로 민원을 걸러 냅니다. 결과가 없더라도 표 제목과 열 제목은 유지하고 두 열을 합쳐 안내합니다.

<div class="demo vp-raw"><ReactDemo name="TableResults" /></div>

<<< ./demos/TableResults.tsx

## 조회 결과가 없을 때 빈 표만 보여 줘도 되나요? {#usage-tip}

조회가 끝나면 결과가 없다는 문구와 검색 조건 변경 방법을 표시합니다. 결과가 없을 때는 이동할 곳이 없는 [페이지네이션](/components/pagination)도 숨깁니다.

## React에서 검색 결과를 표로 렌더링하려면? {#implementation}

`Table.Tbody` 안에서 결과를 `map`으로 순회하고 `Table.Tr`에 고유한 `key`를 지정합니다. 열 제목과 같은 순서로 `Table.Td`를 배치하세요.

[실습에서 확인하기 — 검색 결과를 표로 표시하기](/guide/data-lookup)

[검색 조건과 페이지 번호를 함께 관리하는 표 예제](/components/pagination#example)

## API

## Table

<ComponentApi name="Table" />
