import { chapters } from './content/chapters.ts'
import type { Chapter } from './content/chapters.ts'
import { difficulties } from './content/languages.ts'
import type { Difficulty, Language } from './content/languages.ts'
import { allPuzzles } from './puzzles/definitions.ts'

export const storageKey = 'journey-of-my-life:v2'
export const legacyPrefix = 'puzzle-of-my-life:v1:'

export interface Attempt {
  hints: number
  errors: number
  ms: number
  started: boolean
  skipped: boolean
  solved: boolean
  solvedWithoutHints: boolean
}

export interface Progress {
  version: 2
  language: Language
  difficulty: Difficulty | null
  attempts: Record<string, Attempt>
  legacy: Record<string, 'solved' | 'revealed'>
  legacyHints: number
}

export const emptyAttempt: Attempt = {
  hints: 0, errors: 0, ms: 0, started: false, skipped: false, solved: false, solvedWithoutHints: false,
}

type StorageReader = Pick<Storage, 'getItem'>

export function freshProgress(language: Language = 'en'): Progress {
  return { version: 2, language, difficulty: null, attempts: {}, legacy: {}, legacyHints: 0 }
}

function readValue(storage: StorageReader, key: string): unknown {
  try {
    return JSON.parse(storage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
}

function count(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.floor(value))) : 0
}

export function readProgress(storage: StorageReader): Progress {
  const saved = record(readValue(storage, storageKey))
  const progress = freshProgress(saved.language === 'de' ? 'de' : 'en')
  if (saved.version === 2) {
    progress.difficulty = difficulties.find((level) => level === saved.difficulty) ?? null
    const savedAttempts = record(saved.attempts)
    for (const puzzle of allPuzzles) {
      if (!(puzzle.id in savedAttempts)) continue
      const value = record(savedAttempts[puzzle.id])
      progress.attempts[puzzle.id] = {
        hints: Math.min(count(value.hints), puzzle.hints.length),
        errors: count(value.errors), ms: count(value.ms),
        started: value.started === true, skipped: value.skipped === true,
        solved: value.solved === true, solvedWithoutHints: value.solved === true && value.solvedWithoutHints === true,
      }
    }
    const legacy = record(saved.legacy)
    for (const chapter of chapters) {
      const completed = legacy[chapter.id]
      if (completed === 'solved' || completed === 'revealed') progress.legacy[chapter.id] = completed
    }
    progress.legacyHints = count(saved.legacyHints)
    return progress
  }

  for (const chapter of chapters) {
    const value = record(readValue(storage, legacyPrefix + chapter.id))
    if (value.completed === 'solved' || value.completed === 'revealed') progress.legacy[chapter.id] = value.completed
    progress.legacyHints += Math.min(3, count(value.hints))
  }
  return progress
}

export type ProgressUpdate = (progress: Progress) => Progress
export type AttemptUpdate = (id: string, change: (attempt: Attempt) => Attempt) => void

export function updateAttempt(progress: Progress, id: string, change: (attempt: Attempt) => Attempt): Progress {
  const previous = progress.attempts[id] ?? emptyAttempt
  const next = change(previous)
  return next === previous ? progress : { ...progress, attempts: { ...progress.attempts, [id]: next } }
}

export function chapterResult(progress: Progress, id: string) {
  const results = difficulties.map((level) => progress.attempts[`${id}:${level}`])
  if (results.some((result) => result?.solved)) return 'solved'
  if (progress.legacy[id]) return 'legacy'
  if (results.some((result) => result?.skipped)) return 'skipped'
  return undefined
}

export function firstIncomplete(progress: Progress) {
  return chapters.find((chapter) => !chapterResult(progress, chapter.id))
}

export function earnedPortrait(chapter: Chapter, progress: Progress) {
  if (chapterResult(progress, chapter.id) === 'solved' || progress.legacy[chapter.id] === 'solved') {
    return chapter.portrait
  }
}

export type ChapterStatus = 'complete' | 'skipped' | 'available' | 'locked'
export function chapterStatus(id: string, progress: Progress): ChapterStatus {
  const result = chapterResult(progress, id)
  if (result === 'skipped') return 'skipped'
  if (result) return 'complete'
  return id === firstIncomplete(progress)?.id ? 'available' : 'locked'
}

export function journeyStats(progress: Progress) {
  const attempts = Object.values(progress.attempts)
  return {
    solved: attempts.filter((attempt) => attempt.solved).length,
    skipped: attempts.filter((attempt) => attempt.skipped && !attempt.solved).length,
    unlocked: chapters.filter((chapter) => chapterResult(progress, chapter.id)).length,
    hints: progress.legacyHints + attempts.reduce((total, attempt) => total + attempt.hints, 0),
    errors: attempts.reduce((total, attempt) => total + attempt.errors, 0),
    ms: attempts.reduce((total, attempt) => total + attempt.ms, 0),
    levels: difficulties.filter((difficulty) => chapters.some(({ id }) => {
      const attempt = progress.attempts[`${id}:${difficulty}`]
      return attempt && (attempt.started || attempt.solved || attempt.skipped)
    })),
  }
}
