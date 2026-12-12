# 운영기관 식별자 Identifier

`Identifier`의 `text`에 운영기관을 명시하면 서비스 이름과 관리 주체를 구분해 안내할 수 있습니다.

## 기본

기관명을 설정값으로 관리한다면 같은 값으로 `text`와 하단 연락처를 구성합니다.

<div class="demo vp-raw"><ReactDemo name="Identifier" /></div>

<<< ./demos/Identifier.tsx

## 운영 기관을 두 언어로 안내 {#example}

언어를 전환하면 로고의 대체 텍스트와 운영 주체 안내문, 발음에 사용하는 언어 정보가 함께 바뀝니다.

<div class="demo vp-raw"><ReactDemo name="IdentifierLocale" /></div>

<<< ./demos/IdentifierLocale.tsx

## 서비스 이름과 운영기관 이름이 다르면 무엇을 쓰나요? {#usage-tip}

운영 책임이 있는 기관의 정식 명칭을 씁니다. 문의 주소와 담당 부서는 [푸터](/components/footer)에 적어 누구에게 연락해야 하는지 알려 주세요.

## React에서 로고와 운영 문구를 따로 지정하려면? {#implementation}

`logoAlt`에 로고의 이름을, `text`에 운영 주체가 포함된 문장을 전달합니다. 두 값에 같은 문장 전체를 반복하지 마세요.

## API

## Identifier

<ComponentApi name="Identifier" />
