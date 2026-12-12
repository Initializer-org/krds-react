# 링크 Link

`Link`의 `href`에 안내 페이지 주소를 넣고 자식으로 목적지를 설명하는 문구를 전달합니다.

## 기본

같은 화면에 링크가 여러 개 있다면 ‘바로가기’ 대신 ‘신청 자격 확인’처럼 링크만 읽어도 의미가 통하게 합니다.

<div class="demo vp-raw"><ReactDemo name="Link" /></div>

<<< ./demos/Link.tsx

## 외부 사이트를 새 창으로 열기 {#example}

링크 문구에 목적지를 명시하고 새 창이 열린다는 사실을 미리 알립니다.

<div class="demo vp-raw"><ReactDemo name="LinkExternal" /></div>

<<< ./demos/LinkExternal.tsx

## 다운로드와 화면 전환에도 버튼을 써야 하나요? {#usage-tip}

파일이나 페이지의 주소가 있다면 링크를 사용하고 목적지를 문구에 포함합니다. 저장 요청이나 대화 상자 열기처럼 현재 화면에서 실행할 동작에는 [버튼](/components/button)을 사용합니다.

## React에서 새 창 아이콘까지 함께 표시하려면? {#implementation}

`<Link external href={url}>기관 홈페이지</Link>`처럼 작성합니다. `external`은 새 창 대상과 `rel`, 기본 아이콘을 함께 설정합니다.

## API

## Link

<ComponentApi name="Link" />
