# 표 Table

`Table.Caption`으로 표의 주제를 알리고 `Table.Thead`와 `Table.Tbody`로 열 제목과 신청 내역을 나눕니다.

## 기본

`Table.Tr` 안에서 열 제목은 `<Table.Th scope="col">`, 데이터는 `Table.Td`로 작성해 각 값의 의미를 구분합니다.

<div class="demo vp-raw"><ReactDemo name="Table" /></div>

<<< ./demos/Table.tsx

## 조회 결과가 없을 때 빈 표만 보여 줘도 되나요? {#usage-tip}

조회가 끝나면 결과가 없다는 문구와 검색 조건 변경 방법을 표시합니다. 결과가 없을 때는 이동할 곳이 없는 [페이지네이션](/components/pagination)도 숨깁니다.

## API

## Table

<ComponentApi name="Table" />
