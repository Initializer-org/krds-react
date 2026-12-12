# 구조화 목록 Structured list

`StructuredList`에 신청 건마다 `StructuredListItem`을 추가해 제목과 접수 정보를 묶어 보여 줍니다.

## 기본

`StructuredListBody` 안에서 서비스 이름은 `StructuredListTitle`, 접수일과 부가 정보는 `StructuredListDescription`에 넣습니다.

<div class="demo vp-raw"><ReactDemo name="StructuredList" /></div>

<<< ./demos/StructuredList.tsx

## 정렬해도 항목 상태 유지하기 {#example}

신청 한 건을 확인한 뒤 순서를 바꿔 보세요. 고유한 신청 번호를 키로 쓰면 체크 표시가 같은 신청에 남습니다.

<div class="demo vp-raw"><ReactDemo name="StructuredListSort" /></div>

<<< ./demos/StructuredListSort.tsx

## 신청 내역은 카드와 표 중 어느 쪽이 좋나요? {#usage-tip}

각 신청의 상세 설명과 작업 버튼을 함께 보여 줄 때는 카드를 사용합니다. 날짜나 금액을 항목끼리 비교하는 것이 중요하다면 [표](/components/table)가 적합합니다.

## React에서 정렬 후에도 각 카드 상태를 유지하려면? {#implementation}

`map`으로 만드는 `StructuredListItem`의 `key`를 신청 ID로 지정합니다. 배열 순번을 사용하면 정렬 후 다른 항목에 상태가 연결될 수 있습니다.

[실습에서 확인하기 — 검색 결과를 카드로 전환하기](/guide/data-lookup)

## API

## StructuredList

<ComponentApi name="StructuredList" />

## StructuredListItem

<ComponentApi name="StructuredListItem" />
