# 패널 Panel

`HelpPanel`은 작성 중 참고할 설명을, `TutorialPanel`은 순서대로 따라 할 절차를 보여 줍니다.

## 도움 패널

`HelpPanelContent`에 `srOnlyTitle`로 이름을 붙이고 항목별로 `HelpSection`을 배치합니다. 처음부터 펼쳐 두려면 `defaultOpen`을 지정합니다.

<DemoFrame src="/frame/panel/help" title="도움 패널 예제" :height="560" :width="1024" />

<<< ./demos/HelpPanel.tsx

## 따라하기 패널

<DemoFrame src="/frame/panel/tutorial" title="따라하기 패널 예제" :height="560" :width="1024" />

<<< ./demos/TutorialPanel.tsx

## 도움말을 보면서 계속 작성하려면 어떤 방식을 쓰나요? {#usage-tip}

단계를 따라가며 참고할 설명은 패널에 둡니다. 사용자가 확인 후에만 다음 작업으로 넘어가야 한다면 [모달](/components/modal)을 선택합니다.

## React에서 따라하기 탭을 먼저 열려면? {#implementation}

`TutorialPanel`에 `defaultActiveTab="tutorial"`을 지정합니다. 외부에서 탭을 바꿔야 하면 `activeTab`과 `onTabChange`를 함께 사용합니다.

## API

## HelpPanel

<ComponentApi name="HelpPanel" />

## TutorialPanel

<ComponentApi name="TutorialPanel" />
