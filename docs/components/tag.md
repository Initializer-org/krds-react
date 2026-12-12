# 태그 Tag

`TagWrap`에 여러 `Tag`를 넣고 연결할 주제가 있으면 `variant="link"`와 `href`를 지정합니다.

## 기본

주제별 목록으로 이동하는 태그에만 주소를 넣습니다. 배열을 순회해 표시한다면 각 태그의 고유 ID를 `key`로 사용합니다.

<div class="demo vp-raw"><ReactDemo name="Tag" /></div>

<<< ./demos/Tag.tsx

## 검색 조건 태그를 지워도 결과가 그대로라면 무엇을 확인하나요? {#usage-tip}

태그를 지울 때 실제 필터 값도 초기화하고 결과를 다시 조회하세요. [체크박스](/components/checkbox)와 태그가 같은 상태를 참조하면 두 표시가 어긋나지 않습니다.

## API

## Tag

<ComponentApi name="Tag" />
