# 텍스트 영역 Textarea

`Textarea`에 `label`로 문의 항목을 지정하고 `value`와 `onChange`로 여러 줄의 작성 내용을 관리합니다.

## 기본

`showCount`로 글자 수를 보여 주고 `countTotal`로 기준 길이를 지정합니다. 제출 전에는 서비스의 실제 길이 제한도 검사합니다.

<div class="demo vp-raw"><ReactDemo name="Textarea" /></div>

<<< ./demos/Textarea.tsx

## 남은 글자 수와 초과 안내 {#example}

기본 카운터 대신 남은 글자 수를 보여 줍니다. 입력을 중간에 자르지 않고 기준을 넘으면 줄여야 할 글자 수를 알려 줍니다.

<div class="demo vp-raw"><ReactDemo name="TextareaRemaining" /></div>

<<< ./demos/TextareaRemaining.tsx

## 글자 수 제한을 넘겼을 때 입력한 내용을 지워야 하나요? {#usage-tip}

작성한 내용은 유지하고 허용 길이와 초과한 글자 수를 알려 주세요. 이름처럼 한 줄이면 충분한 항목은 [입력 필드](/components/input)를 사용합니다.

## React에서 남은 글자 수를 직접 계산하려면? {#implementation}

`value`와 `onChange`로 문자열을 관리하고 `Math.max(0, limit - value.length)`로 남은 길이를 계산합니다. `maxLength`를 지정하면 기본 카운터가 표시됩니다. 별도 카운터만 쓰려면 `maxLength`를 생략하고 `showCount={false}`로 설정하세요.

## API

## Textarea

<ComponentApi name="Textarea" />
