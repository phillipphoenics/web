import { useEffect, useState } from 'react'
import { chapters } from './content/chapters'
import type { Chapter } from './content/chapters'

const storagePrefix = 'puzzle-of-my-life:v1:'
export type Completion = 'solved' | 'revealed'

export interface ChapterProgress {
  hints: number
  completed?: Completion
}

export type Progress = Record<string, ChapterProgress>

const emptyChapterProgress: ChapterProgress = { hints: 0 }

function readChapter(id: string): ChapterProgress {
  try {
    const value = JSON.parse(localStorage.getItem(storagePrefix + id) ?? 'null')
    if (!value || typeof value !== 'object') return emptyChapterProgress

    const hints = Number.isInteger(value.hints) ? Math.min(3, Math.max(0, value.hints)) : 0
    const completed = value.completed === 'solved' || value.completed === 'revealed'
      ? value.completed as Completion
      : undefined
    return { hints, completed }
  } catch {
    return emptyChapterProgress
  }
}

function readProgress(): Progress {
  return Object.fromEntries(chapters.map(({ id }) => [id, readChapter(id)]))
}

function mergeProgress(current: ChapterProgress, next: ChapterProgress): ChapterProgress {
  return {
    hints: Math.max(current.hints, next.hints),
    completed: current.completed === 'solved' || next.completed === 'solved'
      ? 'solved'
      : current.completed ?? next.completed,
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(readProgress)

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === null) {
        setProgress(readProgress())
        return
      }
      const chapter = chapters.find(({ id }) => storagePrefix + id === event.key)
      if (chapter) setProgress((current) => ({ ...current, [chapter.id]: readChapter(chapter.id) }))
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function update(id: string, changes: ChapterProgress) {
    let next = mergeProgress(mergeProgress(progress[id], readChapter(id)), changes)
    try {
      localStorage.setItem(storagePrefix + id, JSON.stringify(next))
    } catch {
      next = mergeProgress(progress[id], changes)
    }
    setProgress((current) => ({ ...current, [id]: mergeProgress(current[id], next) }))
  }

  return { progress, update }
}

export type ChapterStatus = 'complete' | 'available' | 'locked' | 'planned'

export const playableChapters = chapters.filter((chapter) => chapter.puzzle)

export function chapterStatus(chapter: Chapter, progress: Progress): ChapterStatus {
  if (!chapter.puzzle) return 'planned'
  if (progress[chapter.id]?.completed) return 'complete'
  const firstIncomplete = playableChapters.find(({ id }) => !progress[id]?.completed)
  return firstIncomplete?.id === chapter.id ? 'available' : 'locked'
}
