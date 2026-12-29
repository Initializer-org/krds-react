import { createRef } from 'react'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { HelpPanel, HelpPanelTrigger, HelpPanelClose, TutorialPanel } from '@/index'
import { render, screen } from './utils'

test('도움말은 표시 전환 후 비활성·숨김·탭 제외 항목을 건너뛰고 첫 링크에 초점을 둔다', async () => {
  const { container } = render(
    <HelpPanel>
      <HelpPanelTrigger>도움 열기</HelpPanelTrigger>
      <button disabled>비활성</button>
      <button hidden>숨김</button>
      <button tabIndex={-1}>탭 제외</button>
      <a href="#guide">작성 안내</a>
      <HelpPanelClose />
    </HelpPanel>
  )
  container.querySelector<HTMLElement>('.krds-help-panel')!.style.transition = 'visibility 100ms 150ms'
  const trigger = screen.getByRole('button', { name: '도움 열기' })
  trigger.focus()
  await userEvent.keyboard('{Enter}')
  await expect.element(page.getByRole('link', { name: '작성 안내' })).toHaveFocus()
  await userEvent.keyboard('{Escape}')
  await expect.element(trigger).toHaveFocus()
})

test('따라하기는 다른 도움말의 펼침 상태를 바꾸지 않고 열고 닫을 때 초점을 이동한다', async () => {
  render(
    <>
      <HelpPanel>
        <HelpPanelTrigger style={{ right: '20rem' }}>별도 도움말</HelpPanelTrigger>
        <HelpPanelClose />
      </HelpPanel>
      <TutorialPanel>
        <TutorialPanel.Trigger>따라하기 열기</TutorialPanel.Trigger>
        <TutorialPanel.Container>
          <button disabled>비활성</button>
          <a href="#step">첫 단계</a>
          <TutorialPanel.Close>따라하기 닫기</TutorialPanel.Close>
        </TutorialPanel.Container>
      </TutorialPanel>
    </>
  )
  const trigger = screen.getByRole('button', { name: '따라하기 열기' })
  const other = screen.getByRole('button', { name: '별도 도움말' })
  trigger.focus()
  await userEvent.keyboard('{Enter}')
  expect(other).toHaveAttribute('aria-expanded', 'false')
  expect(trigger).toHaveAttribute('aria-expanded', 'true')
  expect(document.getElementById(trigger.getAttribute('aria-controls')!)).toHaveClass('krds-help-panel')
  await expect.element(page.getByRole('link', { name: '첫 단계' })).toHaveFocus()
  await page.getByRole('button', { name: '따라하기 닫기' }).click()
  await expect.element(trigger).toHaveFocus()
})

test('외부에서 열고 닫을 때 사용자가 옮긴 초점을 뺏지 않는다', async () => {
  const view = (open: boolean) => (
    <>
      <button>외부 작업</button>
      <HelpPanel isOpen={open}>
        <HelpPanelTrigger>도움말</HelpPanelTrigger>
        <a href="#guide">작성 안내</a>
      </HelpPanel>
    </>
  )
  const { rerender, container } = render(view(false))
  const other = screen.getByRole('button', { name: '외부 작업' })
  screen.getByRole('button', { name: '도움말' }).focus()
  rerender(view(true))
  other.focus()
  await Promise.allSettled(container.getAnimations({ subtree: true }).map(a => a.finished))
  expect(other).toHaveFocus()
  rerender(view(false))
  expect(other).toHaveFocus()
})

test('따라하기의 사용자 지정 id와 외부 ref를 유지한다', async () => {
  const trigger = createRef<HTMLButtonElement>()
  const panel = createRef<HTMLDivElement>()
  const close = createRef<HTMLButtonElement>()
  const { unmount } = render(
    <TutorialPanel>
      <TutorialPanel.Trigger ref={trigger}>절차 열기</TutorialPanel.Trigger>
      <TutorialPanel.Container ref={panel} id="steps">
        <TutorialPanel.Close ref={close}>절차 닫기</TutorialPanel.Close>
      </TutorialPanel.Container>
    </TutorialPanel>
  )
  expect(trigger.current).toHaveAttribute('aria-controls', 'steps')
  expect(panel.current).toBe(document.getElementById('steps'))
  expect(panel.current).toContainElement(close.current)
  unmount()
  expect(trigger.current).toBeNull()
  expect(panel.current).toBeNull()
  expect(close.current).toBeNull()
})
