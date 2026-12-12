# 푸터 Footer

`Footer`에 `address`와 `copyright`를 전달하면 모든 화면 하단에 같은 기관 정보와 저작권 문구를 표시할 수 있습니다.

## 기본

공통 레이아웃에 한 번 배치하고 주소와 저작권 문구를 기관 설정에서 가져오면 페이지마다 따로 수정할 필요가 없습니다.

<DemoFrame src="/frame/footer/basic" title="푸터 기본 예제" :height="420" :width="1024" />

<<< ./demos/Footer.tsx

## 운영 기관과 문의처 분리 {#example}

하단에는 상담 시간을 표시하고 별도의 `Identifier`에 운영 기관을 한 번만 표시합니다.

<DemoFrame src="/frame/footer/example" title="운영 기관과 문의처 분리" :height="420" :width="1024" />

<<< ./demos/FooterContact.tsx

## 운영 기관과 문의처는 어디에 표시하나요? {#usage-tip}

하단에 기관명, 주소, 실제 연락 가능한 전화번호를 함께 적습니다. 사이트 운영 주체를 짧게 강조하려면 [운영기관 식별자](/components/identifier)를 함께 사용하세요.

## React에서 기관 정보가 두 번 나오면 어떻게 하나요? {#implementation}

이미 별도의 `Identifier`를 렌더링한다면 `<Footer hideIdentifier />`로 내장 식별 영역을 숨깁니다. 주소와 연락처는 `address`와 `contacts`에 유지할 수 있습니다.

## API

## Footer

<ComponentApi name="Footer" />
