# 언어 변경 Language switcher

`LanguageSwitcher`에 `options`와 `defaultValue`를 전달하면 지원 언어 목록과 처음 선택된 언어를 설정할 수 있습니다.

## 기본

각 옵션의 `value`에는 언어 코드를, `label`에는 해당 언어로 쓴 이름을 넣습니다. `LanguageSwitcher.Menu` 안에 현재 언어와 선택 목록을 배치합니다.

<div class="demo vp-raw"><ReactDemo name="LanguageSwitcher" /></div>

<<< ./demos/LanguageSwitcher.tsx

## 언어 선택과 메뉴 닫기 {#example}

선택된 코드로 안내문의 언어를 바꾸고 메뉴를 닫습니다. 예제에서는 현재 문서의 언어 설정을 유지합니다.

<div class="demo vp-raw"><ReactDemo name="LanguageSwitcherControlled" /></div>

<<< ./demos/LanguageSwitcherControlled.tsx

## 언어를 선택하면 본문도 자동으로 번역되나요? {#usage-tip}

언어 선택 후 번역 리소스를 바꾸거나 대응하는 언어별 경로로 이동하는 처리는 앱에서 합니다. [헤더](/components/header)와 본문, 문서의 `lang` 값도 함께 갱신하세요.

## React에서 언어 변경과 메뉴 닫기를 함께 처리하려면? {#implementation}

`onChange`에서 다음 언어 코드를 저장하고 `open`을 거짓으로 바꿉니다. 사용자가 직접 여닫을 때는 `onOpenChange`로 같은 상태를 갱신합니다.

## API

## LanguageSwitcher

<ComponentApi name="LanguageSwitcher" />
