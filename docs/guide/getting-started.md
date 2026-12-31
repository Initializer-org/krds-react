---
title: React 설치와 첫 폼 예제, Next.js 설정
description: '@krds.ui/react를 설치하고 TextInput과 Button으로 첫 신청 폼을 만드세요. React 18.2 이상에서 스타일을 적용하는 위치와 Next.js App Router 설정을 설명합니다.'
---

# KRDS React 설치와 시작하기

`npm install @krds.ui/react`로 설치하고 앱 진입점에서 `@krds.ui/react/style`을 한 번 불러오세요. `TextInput`과 `Button`을 가져오면 이름 입력란과 신청 버튼을 만들 수 있습니다.

## 설치

::: code-group

```sh [npm]
npm install @krds.ui/react
```

```sh [pnpm]
pnpm add @krds.ui/react
```

```sh [yarn]
yarn add @krds.ui/react
```

:::

## 스타일

애플리케이션 엔트리에서 스타일을 한 번 import합니다. 아이콘은 CSS 안에 data URI로 들어 있어 따로 복사할 자산이 없습니다.

```ts
import '@krds.ui/react/style'
```

TypeScript 6부터 기본으로 켜진 `noUncheckedSideEffectImports`에서도 오류가 나지 않도록 패키지에 빈 타입 선언이 들어 있습니다.

## 컴포넌트 import

Vite 프로젝트라면 `src/App.tsx`에 아래 코드를 넣으세요. [이름 입력란](/components/input)과 [신청 버튼](/components/button)이 보이면 [로그인 폼](/guide/login)에서 제출 처리까지 확인할 수 있습니다.

```tsx
import { Button, TextInput } from '@krds.ui/react'

export default function ApplyForm() {
  return (
    <>
      <TextInput label="신청인 이름" />
      <Button variant="primary">신청하기</Button>
    </>
  )
}
```

## Next.js App Router

빌드 결과 첫 줄에 `"use client"`가 있어 서버 컴포넌트(`app/page.tsx` 등)에서 바로 import할 수 있습니다. 스타일은 루트 레이아웃에서 import합니다.

```tsx
// app/layout.tsx
import '@krds.ui/react/style'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
```

## 예제 프로젝트

위 설정을 담은 Vite + React + TypeScript 예제가 저장소의 [`examples/vite`](https://github.com/Initializer-org/krds-react/tree/main/examples/vite)에 있습니다.

## 글꼴

krds-react CSS는 글꼴로 Pretendard GOV를 지정하지만 글꼴 파일은 넣지 않습니다. 애플리케이션에서 Pretendard GOV를 불러와야 KRDS와 같은 글꼴로 보입니다.

## 요구사항

- React `>=18.2.0`
- ESM을 지원하는 번들러

## 원본과의 차이

공식 krds-react에서 고친 접근성·호환성 문제와 추가 export는 [개선 사항](/#improvements)에 정리했습니다.

설치 패키지 선택, Next.js 이벤트 처리, 접근성 검증 범위는 [자주 묻는 질문](/guide/faq)에서 확인할 수 있습니다.

[민원 신청서 만들기](/guide/application)에서 입력 검증과 본인확인 수단 선택을 실습하고, [AI로 개발하기](/guide/ai)에서 예제와 API가 포함된 문서를 확인하세요.

## 설치 후 컴포넌트를 찾지 못하면 어떻게 하나요? {#troubleshooting}

`npm ls react react-dom @krds.ui/react`로 버전을 확인하세요. React와 React DOM은 각각 18.2 이상이어야 합니다. 이름이 잘못된 경우 `@krds.ui/react`에서 `Button`을 이름으로 가져오고, ESM 프로젝트에서 `import`를 사용하세요.

다른 환경에서 옮겨 왔다면 [프레임워크별 패키지와 문서 범위](/guide/faq#component-coverage)를 먼저 비교하세요.

## 버튼에 스타일이 없거나 다른 CSS와 충돌하면 어떻게 하나요? {#style-conflicts}

앱 진입점 또는 Next.js의 루트 레이아웃에서 `import '@krds.ui/react/style'`을 한 번 실행하세요. 페이지를 전환할 때만 모양이 바뀐다면 각 페이지가 서로 다른 순서로 전역 스타일을 불러오는지 확인합니다.

개발자 도구에서 [버튼](/components/button)을 선택해 적용된 여백과 색상 규칙을 확인하세요. 전역 초기화 규칙이 덮어쓰면 적용 범위를 좁히고, 필요한 화면 안에서만 디자인 토큰을 조정합니다.

## 서버 렌더링과 브라우저의 첫 화면이 다르면 어떻게 하나요? {#ssr-check}

Next.js App Router에서 상태나 이벤트를 사용하는 파일 첫 줄에 `'use client'`를 넣고 해당 파일 안에서 핸들러를 만드세요. 첫 렌더에서는 서버와 같은 값을 사용하고 `localStorage`는 `useEffect`에서 읽습니다.

## 패키지 정보 {#package-info}

KRDS React(`@krds.ui/react`)는 [KRDS(대한민국 정부 디자인 시스템)](https://www.krds.go.kr/html/site/index.html) 공식 React 패키지 [krds-react](https://www.npmjs.com/package/krds-react) 1.1.1(ISC)의 디자인과 컴포넌트 API를 기반으로, 접근성 오류와 React 18 Modal 문제를 수정하고 Next.js·TypeScript 연결을 보완한 라이브러리입니다. 구체적인 차이는 [공식 패키지에서 개선한 점](/#improvements)을 참고하세요.

이 패키지는 **ESM 전용**이며 CommonJS `require()`는 지원하지 않습니다.

GitHub 저장소는 `Initializer-org/krds-react`입니다. 설치할 npm 패키지는 [`@krds.ui/react`](https://www.npmjs.com/package/@krds.ui/react)입니다. [패키지 이름 구분하기](/guide/faq#package-names)

## 실습 예제

- [로그인 폼과 오류 처리](/guide/login)에서 중복 제출을 막고 입력 오류를 표시합니다.
- [데이터 조회와 재시도](/guide/data-lookup)에서 빈 결과와 통신 실패를 구분합니다.
- [다단계 신청서 만들기](/guide/multi-step)에서 이전 단계로 돌아가도 초안을 유지합니다.
