# 토글 스위치 Toggle switch

`ToggleSwitch`의 `onChange`에서 변경된 불리언 값을 받아 문자 알림 설정에 반영합니다.

## 기본

`label`에는 ‘문자 알림’처럼 설정 이름을 지정합니다. 상태가 바뀌어도 이름은 유지하고 선택 상태만 갱신합니다.

<div class="demo vp-raw"><ReactDemo name="ToggleSwitch" /></div>

<<< ./demos/ToggleSwitch.tsx

## 알림 설정 저장 실패 시 복원 {#example}

저장 중에는 추가 변경을 막습니다. 실패 재현을 선택하면 이전 값으로 되돌리고 결과를 안내합니다. 실제 서버 요청은 보내지 않습니다.

<div class="demo vp-raw"><ReactDemo name="ToggleSwitchSave" /></div>

<<< ./demos/ToggleSwitchSave.tsx

## 스위치를 바꾸면 바로 저장해야 하나요? {#usage-tip}

즉시 적용되는 설정에 사용하고 저장 요청이 실패하면 원래 값으로 복구한 뒤 이유를 알려 주세요. 제출할 때 한꺼번에 반영하는 항목에는 [체크박스](/components/checkbox)가 어울립니다.

## React에서 스위치 상태를 직접 제어하려면? {#implementation}

`checked={enabled}`와 `onChange={setEnabled}`를 사용합니다. 첫 번째 인자는 변경된 불리언 값이고 두 번째 인자는 입력 이벤트입니다.

## API

## ToggleSwitch

<ComponentApi name="ToggleSwitch" />
