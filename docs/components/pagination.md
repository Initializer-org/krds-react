# 페이지네이션 Pagination

`Pagination`의 `totalPages`에 전체 페이지 수를, `defaultPage`에 처음 표시할 페이지를 지정합니다.

## 기본

`totalPages`는 전체 건수를 한 페이지의 표시 건수로 나눠 올림한 값입니다. 95건을 10건씩 표시하면 10을 전달합니다.

<div class="demo vp-raw"><ReactDemo name="Pagination" /></div>

<<< ./demos/Pagination.tsx

## 검색 결과와 페이지 번호 동기화 {#example}

두 번째 페이지에서 ‘발급’을 입력해 보세요. `currentPage`가 1로 돌아가고 한 페이지 안에 결과가 모두 들어오면 페이지 이동 버튼이 사라집니다.

<div class="demo vp-raw"><ReactDemo name="PagedTable" /></div>

<<< ./demos/PagedTable.tsx

## 검색 조건을 바꾸면 현재 페이지는 어떻게 하나요? {#usage-tip}

첫 페이지로 이동하고 새 결과 수로 전체 페이지 수를 다시 계산하세요. [표](/components/table)와 페이지 번호를 같은 조회 결과로 갱신하면 빈 페이지에 남는 일을 막을 수 있습니다.

## React에서 URL과 현재 페이지를 맞추려면? {#implementation}

검색 매개변수에서 읽은 번호를 `currentPage`에 전달하고 `onChange`에서 URL을 갱신합니다. 뒤로 가기에도 맞춰야 한다면 `defaultPage`만으로 초기화하지 마세요.

[실습에서 확인하기 — 페이지 이동과 재조회 시 초기화](/guide/data-lookup)

### 주소 공유와 뒤로 가기

다른 페이지 번호를 선택하면 주소의 `page` 값이 바뀝니다. 새로고침하거나 뒤로 가기를 눌러 번호가 복원되는지 확인하세요. 범위를 벗어난 값은 1페이지로 표시합니다.

<div class="demo vp-raw"><ReactDemo name="UrlPagination" /></div>

<<< ./demos/UrlPagination.tsx

## API

## Pagination

<ComponentApi name="Pagination" />
