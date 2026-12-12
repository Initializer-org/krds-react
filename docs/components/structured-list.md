# 구조화 목록 Structured list

`StructuredList`에 신청 건마다 `StructuredListItem`을 추가해 제목과 접수 정보를 묶어 보여 줍니다.

## 기본

`StructuredListBody` 안에서 서비스 이름은 `StructuredListTitle`, 접수일과 부가 정보는 `StructuredListDescription`에 넣습니다.

<div class="demo vp-raw"><ReactDemo name="StructuredList" /></div>

<<< ./demos/StructuredList.tsx

## 신청 내역은 카드와 표 중 어느 쪽이 좋나요? {#usage-tip}

각 신청의 상세 설명과 작업 버튼을 함께 보여 줄 때는 카드를 사용합니다. 날짜나 금액을 항목끼리 비교하는 것이 중요하다면 [표](/components/table)가 적합합니다.

## API

## StructuredList

<ComponentApi name="StructuredList" />

## StructuredListItem

<ComponentApi name="StructuredListItem" />
