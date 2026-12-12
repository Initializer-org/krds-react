# 긴급 공지 Critical alerts

`CriticalAlert`의 `alerts` 배열에 공지별 `variant`와 `message`를 넣어 긴급한 변경 사항을 표시합니다.

## 기본

상세 공지가 있으면 같은 항목에 `href`와 `linkText`를 함께 지정합니다. 예를 들어 ‘점검 시간 확인’으로 목적지를 설명합니다.

<div class="demo vp-raw"><ReactDemo name="CriticalAlert" /></div>

<<< ./demos/CriticalAlert.tsx

## 점검이 끝난 공지 제외 {#example}

점검 완료 처리를 누를 때마다 해당 공지를 제외합니다. 마지막 공지가 사라지면 정상 운영 안내를 표시합니다.

<div class="demo vp-raw"><ReactDemo name="CriticalAlertsResolved" /></div>

<<< ./demos/CriticalAlertsResolved.tsx

## 점검 공지에는 어떤 내용을 먼저 쓰나요? {#usage-tip}

중단되는 서비스와 시간을 본문 첫머리에 적고 대체 접수 방법은 [링크](/components/link)로 연결합니다. 링크를 열지 않아도 영향 범위를 알 수 있어야 합니다.

## React에서 해결된 공지만 내리려면? {#implementation}

공지 데이터에서 해결된 항목을 `filter`로 제외한 뒤 새 배열을 `alerts`에 전달합니다. 남은 항목이 없으면 `CriticalAlert`를 렌더링하지 않습니다.

## API

## CriticalAlert

<ComponentApi name="CriticalAlerts" />
