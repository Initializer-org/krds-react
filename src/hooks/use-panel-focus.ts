import { useEffect, useRef, type MutableRefObject } from 'react'

async function focusFirst(panel: HTMLElement, cancelled: () => boolean) {
  // 패널이 보여도 자식 링크와 버튼은 아직 visibility 전환 중일 수 있다.
  const transitions = panel
    .getAnimations({ subtree: true })
    .filter(
      animation => 'transitionProperty' in animation && animation.transitionProperty === 'visibility' && animation.playState === 'running'
    )
  await Promise.allSettled(transitions.map(animation => animation.finished))
  if (cancelled() || !panel.isConnected) return

  for (const target of panel.querySelectorAll<HTMLElement>('a[href], button, [tabindex], input, textarea, select')) {
    if (target.tabIndex < 0 || target.matches(':disabled')) continue
    target.focus()
    if (panel.ownerDocument.activeElement === target) break
  }
}

/** 처음부터 열린 패널은 그대로 두고 열림 상태가 바뀌는 경우에만 초점을 옮긴다. */
export function usePanelFocus(open: boolean, lastFocusedElementRef: MutableRefObject<HTMLElement | null>) {
  const panelRef = useRef<HTMLDivElement | null>(null)
  const previousOpen = useRef(open)

  useEffect(() => {
    if (previousOpen.current === open) return
    previousOpen.current = open
    const panel = panelRef.current
    if (!panel) return

    const active = panel.ownerDocument.activeElement as HTMLElement | null
    if (!open) {
      if (panel.contains(active)) lastFocusedElementRef.current?.focus()
      lastFocusedElementRef.current = null
      return
    }

    lastFocusedElementRef.current ??= active
    let cancelled = false
    void focusFirst(panel, () => cancelled || panel.ownerDocument.activeElement !== lastFocusedElementRef.current)
    return () => {
      cancelled = true
    }
  }, [open, lastFocusedElementRef])

  return panelRef
}
