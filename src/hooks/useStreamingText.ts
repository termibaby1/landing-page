import { useEffect, useMemo, useState } from 'react'

export function useStreamingText(content: string, active: boolean) {
  const segments = useMemo(() => content.split(' '), [content])
  const [visibleCount, setVisibleCount] = useState(active ? 1 : segments.length)

  useEffect(() => {
    if (!active) {
      setVisibleCount(segments.length)
      return
    }

    setVisibleCount(1)
    const interval = window.setInterval(() => {
      setVisibleCount((current) => {
        if (current >= segments.length) {
          window.clearInterval(interval)
          return segments.length
        }

        return current + 1
      })
    }, 42)

    return () => window.clearInterval(interval)
  }, [active, segments])

  return {
    rendered: segments.slice(0, visibleCount).join(' '),
    isComplete: visibleCount >= segments.length,
  }
}
