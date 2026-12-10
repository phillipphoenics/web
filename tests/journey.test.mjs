import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { chapters } from '../src/content/chapters.ts'
import { achievements } from '../src/content/achievements.ts'
import { fieldNotes } from '../src/content/profile.ts'
import { cvPdf } from '../src/cvDownload.ts'
import { difficulties } from '../src/content/languages.ts'
import { allPuzzles, puzzleCatalogue } from '../src/puzzles/definitions.ts'
import { ballCases, nimStart, nimXor, numberMatches, optimalNimMove, poolResult, remainingCases, takeStones, validQueens, validXor, weighing } from '../src/puzzles/logic.ts'
import { chapterResult, chapterStatus, emptyAttempt, firstIncomplete, freshProgress, journeyStats, legacyPrefix, readProgress, storageKey, updateAttempt } from '../src/progress.ts'

test('ten multilingual chapters each define exactly three stable puzzles', () => {
  assert.equal(chapters.length, 10)
  assert.equal(allPuzzles.length, 30)
  assert.equal(new Set(allPuzzles.map((puzzle) => puzzle.id)).size, 30)
  for (const chapter of chapters) {
    assert.deepEqual(Object.keys(chapter.puzzles), difficulties)
    assert.ok(fieldNotes[chapter.id])
    if (chapter.portrait) assert.ok(existsSync(`public/img/portraits/${chapter.portrait.file}`))
    for (const level of difficulties) {
      const puzzle = chapter.puzzles[level]
      assert.equal(puzzle.id, `${chapter.id}:${level}`)
      assert.equal(puzzle.chapterId, chapter.id)
      assert.ok([2, 3].includes(puzzle.hints.length))
      for (const copy of [puzzle.title, puzzle.prompt, puzzle.explanation, ...puzzle.hints]) {
        assert.ok(copy.en.trim() && copy.de.trim())
      }
    }
  }
  assert.ok(!/look and say|lies und sprich/i.test(puzzleCatalogue['discovering-mathematics'].hard.title.en))
})

test('all numeric and option answers are checked against the puzzle briefing', () => {
  const numeric = {
    'the-beginning:easy': 1, 'the-beginning:medium': 17,
    'team-player:easy': 28, 'team-player:medium': 89.6, 'team-player:hard': 10,
    'economics:easy': 4, 'economics:hard': 0,
    'discovering-mathematics:easy': 65, 'discovering-mathematics:hard': 312211,
    'physics-and-biology:easy': 59, 'physics-and-biology:hard': 14,
    'discovering-programming:easy': 31, 'discovering-programming:medium': 10,
    'applied-bioinformatics:easy': 1024, 'applied-bioinformatics:medium': 50.7, 'applied-bioinformatics:hard': 10,
    'industrial-data-science:medium': 16.67, 'industrial-data-science:hard': 7,
    'computational-neuroscience:medium': 6, 'the-next-chapter:easy': 512,
  }
  const options = {
    'discovering-mathematics:medium': 'no', 'physics-and-biology:medium': 'bothThen',
    'industrial-data-science:easy': 'median', 'computational-neuroscience:easy': '110',
  }
  for (const puzzle of allPuzzles) {
    if (puzzle.kind === 'number') {
      assert.ok(numberMatches(puzzle, String(numeric[puzzle.id])), puzzle.id)
      assert.ok(!numberMatches(puzzle, String(numeric[puzzle.id] + 1)), puzzle.id)
      assert.ok(!numberMatches(puzzle, ''), puzzle.id)
      if (puzzle.strategy) assert.equal(puzzle.strategy.choices.filter((choice) => choice.id === puzzle.strategy.correct).length, 1)
    }
    if (puzzle.kind === 'choice') {
      assert.equal(puzzle.correct, options[puzzle.id])
      assert.equal(puzzle.options.filter((option) => option.id === puzzle.correct).length, 1)
    }
  }

  const alarm = puzzleCatalogue['industrial-data-science'].medium
  for (const value of ['16.67', '16,67 %', '0,1667', '1/6']) assert.ok(numberMatches(alarm, value), value)
  for (const value of ['16..67', '1/6/', '16,67 x', '99%', '1/0']) assert.ok(!numberMatches(alarm, value), value)
  const dna = puzzleCatalogue['applied-bioinformatics'].easy
  for (const value of ['1024', '1.024', '1,024', '1 024']) assert.ok(numberMatches(dna, value), value)
})

test('the twelve-ball strategy distinguishes all 24 possibilities within three weighings', () => {
  for (const scenario of ballCases) {
    let candidateCases = ballCases
    let steps = 0
    const measure = (a, b) => {
      const result = weighing(a, b, scenario)
      candidateCases = remainingCases(candidateCases, a, b, result)
      steps++
      return result
    }
    const first = measure([1, 2, 3, 4], [5, 6, 7, 8])
    if (!first) {
      const second = measure([9, 10, 11], [1, 2, 3])
      if (second) measure([9], [10])
      else measure([12], [1])
    } else {
      const flip = (ball) => first > 0 || ball === 9 ? ball : ball <= 4 ? ball + 4 : ball - 4
      const second = measure([1, 2, 5].map(flip), [3, 6, 9].map(flip))
      if (second > 0) measure([flip(1)], [flip(2)])
      else if (second < 0) measure([flip(3)], [9])
      else measure([flip(7)], [flip(8)])
    }
    assert.ok(steps <= 3)
    assert.deepEqual(candidateCases, [scenario])
  }
})

test('all 92 valid eight-queen arrangements are accepted', () => {
  let solutions = 0
  function place(columns) {
    if (columns.length === 8) {
      if (validQueens(columns.map((col, row) => row * 8 + col))) solutions++
      return
    }
    for (let col = 0; col < 8; col++) if (!columns.includes(col)) place([...columns, col])
  }
  place([])
  assert.equal(solutions, 92)
  assert.equal(validQueens([0, 9, 18, 27, 36, 45, 54, 63]), false)
  assert.equal(validQueens(Array(8).fill(0)), false)
})

test('the pool labels uniquely identify all 1,000 model cases', () => {
  const signatures = new Set()
  for (let sample = 1; sample <= 1000; sample++) {
    const bits = poolResult(sample)
    assert.equal(bits.length, 10)
    assert.equal(bits.reduce((value, bit, index) => value + Number(bit) * 2 ** index, 0), sample)
    signatures.add(bits.join(','))
  }
  assert.equal(signatures.size, 1000)
})

test('Nim always finds the zero-xor move when one exists, and XOR accepts equivalent networks', () => {
  assert.deepEqual(optimalNimMove(nimStart), { index: 0, remove: 2 })
  for (let a = 0; a <= 7; a++) for (let b = 0; b <= 7; b++) for (let c = 0; c <= 7; c++) {
    const piles = [a, b, c]
    const move = optimalNimMove(piles)
    if (!move) {
      assert.deepEqual(piles, [0, 0, 0])
      continue
    }
    assert.ok(move.remove > 0 && move.remove <= piles[move.index])
    const next = takeStones(piles, move.index, move.remove)
    assert.equal(nimXor(next) === 0, nimXor(piles) !== 0)
  }
  assert.ok(validXor('OR', 'NAND', 'AND'))
  assert.ok(validXor('NAND', 'OR', 'AND'))
  assert.ok(!validXor('AND', 'OR', 'OR'))
})

test('legacy chapters stay unlocked without counting as solved variants; saved data is sanitized', () => {
  const data = new Map([
    [legacyPrefix + 'the-beginning', '{"completed":"solved","hints":2}'],
    [legacyPrefix + 'economics', '{"completed":"revealed","hints":3}'],
    [legacyPrefix + 'discovering-mathematics', '{invalid'],
  ])
  const storage = { getItem: (key) => data.get(key) ?? null }
  const migrated = readProgress(storage)
  assert.equal(migrated.language, 'en')
  assert.equal(chapterResult(migrated, 'economics'), 'legacy')
  assert.equal(chapterStatus('the-beginning', migrated), 'complete')
  assert.equal(firstIncomplete(migrated).id, 'team-player')
  assert.equal(journeyStats(migrated).solved, 0)
  assert.equal(journeyStats(migrated).hints, 5)
  data.set(storageKey, JSON.stringify({
    ...migrated, language: 'de', difficulty: 'hard',
    attempts: { 'team-player:hard': { hints: 55, errors: -1, ms: 3100, started: true }, 'unknown:easy': { solved: true } },
  }))
  const restored = readProgress(storage)
  assert.equal(restored.language, 'de')
  assert.equal(restored.difficulty, 'hard')
  assert.equal(restored.attempts['team-player:hard'].hints, 2)
  assert.equal(restored.attempts['team-player:hard'].errors, 0)
  assert.equal(restored.attempts['unknown:easy'], undefined)
  data.set(storageKey, JSON.stringify(freshProgress('de')))
  assert.equal(journeyStats(readProgress(storage)).unlocked, 0)
})

test('skipping opens a chapter without earning solved credit; achievements account for all difficulties', () => {
  let progress = freshProgress()
  progress = updateAttempt(progress, chapters[0].puzzles.easy.id, (attempt) => ({ ...attempt, skipped: true }))
  assert.equal(chapterStatus(chapters[0].id, progress), 'skipped')
  assert.equal(chapterStatus(chapters[1].id, progress), 'available')
  assert.equal(journeyStats(progress).solved, 0)
  assert.equal(journeyStats(progress).skipped, 1)
  assert.equal(achievements(progress).find((badge) => badge.id === 'first').earned, false)

  for (const chapter of chapters) {
    for (const level of difficulties) {
      progress = updateAttempt(progress, chapter.puzzles[level].id, () => ({ ...emptyAttempt, started: true, solved: true, solvedWithoutHints: true }))
    }
  }
  assert.equal(firstIncomplete(progress), undefined)
  assert.equal(journeyStats(progress).solved, 30)
  assert.deepEqual(journeyStats(progress).levels, difficulties)
  assert.ok(achievements(progress).every((badge) => badge.earned))
})

test('PDF is derived from the localized CV and starts with a valid document header', () => {
  assert.match(cvPdf('en'), /^%PDF-1\.4/)
  assert.match(cvPdf('de'), /startxref/)
  assert.notEqual(cvPdf('de'), cvPdf('en'))
  assert.equal(readFileSync('vite.config.ts', 'utf8').includes("base: './'"), true)
})
