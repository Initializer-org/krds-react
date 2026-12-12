# 모달 Modal

`Modal.Trigger`와 `Modal.Content`를 같은 `Modal`에 넣어 신청 확인 버튼과 대화 상자를 연결합니다.

## 기본

`Modal.Header` 안에 `Modal.Title`을 두고 질문은 `Modal.Body`에 적습니다. `Modal.Footer`에는 `Modal.Close`로 닫기 동작을 제공합니다.

<div class="demo vp-raw"><ReactDemo name="Modal" /></div>

<<< ./demos/Modal.tsx

## 대화 상자를 닫은 뒤 초점은 어디로 가야 하나요? {#usage-tip}

기본적으로 창을 열었던 [버튼](/components/button)으로 돌아갑니다. 삭제 후 버튼까지 사라진다면 다음 항목이나 목록 제목으로 초점을 옮겨 사용자가 작업을 이어가게 하세요.

## API

## Modal

<ComponentApi name="Modal" />
