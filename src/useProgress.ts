import { useCallback, useEffect, useRef, useState } from 'react'
import { chapters } from './content/chapters'
import { freshProgress, legacyPrefix, readProgress, storageKey, updateAttempt } from './progress'
import type { AttemptUpdate, Progress, ProgressUpdate } from './progress'

function load() {
  try {
    return readProgress(window.localStorage)
  } catch {
    return freshProgress()
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(load)
  const memory = useRef(progress)
  const unsaved = useRef(false)

  const change = useCallback((edit: ProgressUpdate) => {
    let current = memory.current
    try {
      if (!unsaved.current && localStorage.getItem(storageKey) !== null) current = load()
    } catch {
      // The in-memory journey still works when storage is disabled.
    }
    const next = edit(current)
    memory.current = next
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      unsaved.current = false
    } catch {
      unsaved.current = true
    }
    setProgress(next)
  }, [])

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key !== storageKey && event.key !== null) return
      if (unsaved.current) return
      const next = load()
      memory.current = next
      setProgress(next)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const update: AttemptUpdate = useCallback((id, edit) => change((current) => updateAttempt(current, id, edit)), [change])
  const reset = () => {
    change((current: Progress) => freshProgress(current.language))
    try {
      for (const { id } of chapters) localStorage.removeItem(legacyPrefix + id)
    } catch {
      // The confirmed reset still clears the in-memory journey.
    }
  }

  return { progress, change, update, reset }
}

export function usePuzzleTime(id: string | null, update: AttemptUpdate) {
  useEffect(() => {
    if (!id) return
    const puzzleId = id
    let last: number | null = null

    function tick(stop = false) {
      const now = performance.now()
      const elapsed = last === null ? 0 : Math.round(now - last)
      const active = !stop && document.visibilityState === 'visible' && document.hasFocus()
      last = active ? now : null
      if (elapsed || active) {
        update(puzzleId, (attempt) => !elapsed && attempt.started
          ? attempt
          : { ...attempt, started: true, ms: attempt.ms + elapsed })
      }
    }

    const refresh = () => tick()
    const pause = () => tick(true)
    refresh()
    const timer = window.setInterval(refresh, 4000)
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    window.addEventListener('blur', pause)
    window.addEventListener('pagehide', pause)
    return () => {
      pause()
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('blur', pause)
      window.removeEventListener('pagehide', pause)
    }
  }, [id, update])
}
