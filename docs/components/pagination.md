# 페이지네이션 Pagination

`Pagination`의 `totalPages`에 전체 페이지 수를, `defaultPage`에 처음 표시할 페이지를 지정합니다.

## 기본

`totalPages`는 전체 건수를 한 페이지의 표시 건수로 나눠 올림한 값입니다. 95건을 10건씩 표시하면 10을 전달합니다.

<div class="demo vp-raw"><ReactDemo name="Pagination" /></div>

<<< ./demos/Pagination.tsx

## 검색 조건을 바꾸면 현재 페이지는 어떻게 하나요? {#usage-tip}

첫 페이지로 이동하고 새 결과 수로 전체 페이지 수를 다시 계산하세요. [표](/components/table)와 페이지 번호를 같은 조회 결과로 갱신하면 빈 페이지에 남는 일을 막을 수 있습니다.

## API

## Pagination

<ComponentApi name="Pagination" />
