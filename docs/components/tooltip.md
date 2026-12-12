# 툴팁 Tooltip

`Tooltip`에 `text`로 짧은 설명을 주고 자식으로 화면에 표시할 용어를 전달합니다.

## 기본

‘휴대폰 인증’처럼 짧은 용어에 ‘본인 명의 휴대폰으로 인증합니다’처럼 선택에 필요한 맥락을 덧붙입니다.

<div class="demo vp-raw"><ReactDemo name="Tooltip" /></div>

<<< ./demos/Tooltip.tsx

## 키보드로 용어 설명 확인 {#example}

Tab 키로 용어에 초점을 옮기거나 포인터를 올려 보세요. 신청에 꼭 필요한 정보는 툴팁 밖에도 표시합니다.

<div class="demo vp-raw"><ReactDemo name="TooltipBox" /></div>

<<< ./demos/TooltipBox.tsx

## 툴팁 안에 자세히 보기 링크를 넣어도 되나요? {#usage-tip}

툴팁에는 짧은 설명만 두세요. 링크나 버튼을 눌러야 한다면 사용자가 안쪽으로 초점을 옮길 수 있는 [상황별 도움말](/components/contextual-help)을 사용합니다.

## React에서 긴 설명의 배치를 바꾸려면? {#implementation}

`Tooltip`의 `variant`를 `horizontal`, `vertical`, `box` 중에서 선택합니다. 실제 설명은 `text`에, 화면에 보이는 용어는 자식으로 전달하세요.

## API

## Tooltip

<ComponentApi name="Tooltip" />
