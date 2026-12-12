# 공식 배너 Masthead

`Masthead`의 `text`에 공식 안내 문구를 전달해 정부 서비스의 공통 배너를 구성합니다.

## 기본

공통 레이아웃에서 헤더 앞에 한 번만 렌더링합니다. 화면별 안내나 점검 공지는 별도 영역에 둡니다.

<div class="demo vp-raw"><ReactDemo name="Masthead" /></div>

<<< ./demos/Masthead.tsx

## 설정에 따라 배너 표시 {#example}

안내가 필요하지 않으면 배너 전체를 제거합니다. 체크박스로 표시 여부를 바꿔 보세요.

<DemoFrame src="/frame/masthead/conditional" title="설정에 따라 공식 배너 표시" :height="155" />

<<< ./demos/MastheadConditional.tsx

## 공식 배너에 기관별 안내를 넣어도 되나요? {#usage-tip}

공식 배너는 정부 서비스임을 알리는 용도로 사용합니다. 실제 운영 주체는 [운영기관 식별자](/components/identifier)에 별도로 표시하고 예제 문구는 해당하는 서비스에만 적용하세요.

## React에서 서비스에 따라 배너 표시를 바꾸려면? {#implementation}

서비스 설정이 확인된 경우에만 `{showBanner && <Masthead text={notice} />}`를 렌더링합니다. 빈 문자열을 넘겨 배너 공간을 남기지 마세요.

## API

## Masthead

<ComponentApi name="Masthead" />
