# 텍스트 영역 Textarea

`Textarea`에 `label`로 문의 항목을 지정하고 `value`와 `onChange`로 여러 줄의 작성 내용을 관리합니다.

## 기본

`showCount`로 글자 수를 보여 주고 `countTotal`로 기준 길이를 지정합니다. 제출 전에는 서비스의 실제 길이 제한도 검사합니다.

<div class="demo vp-raw"><ReactDemo name="Textarea" /></div>

<<< ./demos/Textarea.tsx

## 글자 수 제한을 넘겼을 때 입력한 내용을 지워야 하나요? {#usage-tip}

작성한 내용은 유지하고 허용 길이와 초과한 글자 수를 알려 주세요. 이름처럼 한 줄이면 충분한 항목은 [입력 필드](/components/input)를 사용합니다.

## React에서 남은 글자 수를 직접 계산하려면? {#implementation}

`value`와 `onChange`로 문자열을 관리하고 `Math.max(0, limit - value.length)`로 남은 길이를 계산합니다. 중복 표시를 피하려면 `showCount={false}`를 사용하세요.

## API

## Textarea

<ComponentApi name="Textarea" />
