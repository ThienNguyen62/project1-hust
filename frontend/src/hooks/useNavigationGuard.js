import { useEffect, useRef } from 'react'

// Use the browser's entry index when available. Older browsers need a position
// on each dashboard hash entry to undo traversal without losing Forward.
function position() {
  return window.navigation?.currentEntry?.index ?? history.state?.dashboardIndex
}

function remember(index) {
  if (position() == null) history.replaceState({ ...history.state, dashboardIndex: index }, '')
}

export default function useNavigationGuard(panel) {
  const approved = useRef(null)

  function checkLink(event) {
    if (!panel.current || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const href = event.target.closest('a')?.getAttribute('href')
    if (!href?.startsWith('#') || href === location.hash) return
    if (panel.current.allowChange()) {
      approved.current = href
    } else {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  useEffect(() => {
    remember(0)
    let index = position()
    let hash = location.hash

    function checkHistory(event) {
      const next = position() ?? index + 1
      const accepted = approved.current === location.hash
      approved.current = null
      // A cancelled Back/Forward returns to the original entry. Do not
      // notify Dashboard a second time or replace the mounted attendance table.
      if (panel.current && location.hash === hash && next === index) {
        event.stopImmediatePropagation()
        return
      }
      if (!accepted && panel.current && !panel.current.allowChange()) {
        event.stopImmediatePropagation()
        if (index === next) history.replaceState(history.state, '', hash)
        else history.go(index - next)
        return
      }
      remember(next)
      index = next
      hash = location.hash
    }

    window.addEventListener('hashchange', checkHistory, true)
    return () => window.removeEventListener('hashchange', checkHistory, true)
  }, [panel])

  return checkLink
}
