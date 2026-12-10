import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { chapters } from '../src/content/chapters'
import { difficulties } from '../src/content/languages'
import { ballCases, optimalNimMove, remainingCases } from '../src/puzzles/logic'
import { legacyPrefix, storageKey } from '../src/progress'
import type { Puzzle } from '../src/puzzles/types'

const answers: Record<string, string> = {
  'the-beginning:easy': '1', 'the-beginning:medium': '17',
  'team-player:easy': '28', 'team-player:medium': '89,6 %', 'team-player:hard': '10',
  'economics:easy': '4', 'economics:hard': '0',
  'discovering-mathematics:easy': '65', 'discovering-mathematics:medium': 'no', 'discovering-mathematics:hard': '312211',
  'physics-and-biology:easy': '59', 'physics-and-biology:medium': 'bothThen', 'physics-and-biology:hard': '14',
  'discovering-programming:easy': '31', 'discovering-programming:medium': '10',
  'applied-bioinformatics:easy': '1.024', 'applied-bioinformatics:medium': '50.7%', 'applied-bioinformatics:hard': '10',
  'industrial-data-science:easy': 'median', 'industrial-data-science:medium': '1/6', 'industrial-data-science:hard': '7',
  'computational-neuroscience:easy': '110', 'computational-neuroscience:medium': '6', 'the-next-chapter:easy': '512',
}

async function solveScale(page: Page) {
  let cases = ballCases
  async function measure(left: number[], right: number[]) {
    for (let ball = 1; ball <= 12; ball++) {
      const button = page.locator('.scale-balls .tile').nth(ball - 1)
      const side = left.includes(ball) ? 'left' : right.includes(ball) ? 'right' : 'off'
      while (await button.getAttribute('data-side') !== side) await button.click()
    }
    await page.getByRole('button', { name: /^Weigh/ }).click()
    const result = Number(await page.locator('.balance-scale').getAttribute('data-tilt'))
    cases = remainingCases(cases, left, right, result)
    return result
  }

  const first = await measure([1, 2, 3, 4], [5, 6, 7, 8])
  if (first === 0) {
    const second = await measure([9, 10, 11], [1, 2, 3])
    if (second === 0) await measure([12], [1])
    else await measure([9], [10])
  } else {
    const swap = (ball: number) => first > 0 || ball === 9 ? ball : ball <= 4 ? ball + 4 : ball - 4
    const second = await measure([1, 2, 5].map(swap), [3, 6, 9].map(swap))
    if (second > 0) await measure([swap(1)], [swap(2)])
    else if (second < 0) await measure([swap(3)], [9])
    else await measure([swap(7)], [swap(8)])
  }
  expect(cases).toHaveLength(1)
  await page.getByLabel('Ball', { exact: true }).selectOption(String(cases[0].ball))
  await page.getByLabel('Your answer', { exact: true }).selectOption(String(cases[0].deviation))
}

async function solveNim(page: Page) {
  for (let turn = 0; turn < 7; turn++) {
    if (await page.getByText('You took the last stone.').isVisible()) return
    const piles = await page.locator('.nim-piles .tile span:first-of-type').allTextContents()
    const move = optimalNimMove(piles.map((value) => Number(value.split(': ')[1])))
    if (!move) throw new Error('Nim ended without a player victory')
    await page.locator('.nim-piles .tile').nth(move.index).click()
    await page.getByLabel('Stones to remove').selectOption(String(move.remove))
    await page.getByRole('button', { name: 'Make move' }).click()
  }
  await expect(page.getByText('You took the last stone.')).toBeVisible()
}

async function solve(page: Page, puzzle: Puzzle) {
  switch (puzzle.kind) {
    case 'number':
      await page.locator('.answer-number').fill(answers[puzzle.id])
      if (puzzle.strategy) await page.locator(`input[value="${puzzle.strategy.correct}"]`).check()
      break
    case 'choice':
      await page.locator(`input[value="${answers[puzzle.id]}"]`).check()
      break
    case 'doors':
      await page.getByRole('button', { name: /^Door 1/ }).click()
      await expect(page.getByText('Opened, no prize')).toBeVisible()
      await page.getByRole('radio', { name: 'Switch to the other closed door' }).check()
      break
    case 'scale':
      await solveScale(page)
      break
    case 'coins':
      await page.getByRole('button', { name: /^Coin 1 ·/ }).click()
      await page.getByRole('button', { name: /^Coin 2 ·/ }).click()
      await page.getByRole('button', { name: 'Flip the two selected coins' }).click()
      await expect(page.getByRole('button', { name: 'Coin 1 · Tails' })).toBeVisible()
      await page.getByRole('radio', { name: 'No' }).check()
      break
    case 'queens':
      for (const [row, column] of [1, 5, 8, 6, 3, 7, 2, 4].entries()) {
        await page.locator('.chess-square').nth(row * 8 + column - 1).click()
      }
      break
    case 'xor':
      await page.getByRole('radio', { name: 'No' }).check()
      await page.getByLabel('Hidden neuron 1').selectOption('OR')
      await page.getByLabel('Hidden neuron 2').selectOption('NAND')
      await page.getByLabel('Output neuron').selectOption('AND')
      break
    case 'nim':
      await solveNim(page)
      break
  }
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByText('Correct answer!')).toBeVisible()
}

test('plays all 30 riddles, switches language mid-puzzle, and earns achievements', async ({ page }) => {
  test.setTimeout(150_000)
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'The Journey of My Life' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link')).toHaveText(['Journey map', 'View CV'])
  await expect(page.locator('.hero-image')).toHaveCSS('background-image', /valley-daylight\.webp/)
  await page.getByRole('link', { name: 'Start journey' }).click()
  await page.getByRole('button', { name: /^Easy/ }).click()
  await expect(page.getByRole('heading', { name: 'The Wrong Labels' })).toBeVisible()
  await page.locator('.answer-number').fill('2')
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByRole('status')).toContainText('That answer')
  await page.getByRole('button', { name: /^Reveal hint/ }).click()
  await page.getByLabel('Language', { exact: true }).selectOption('de')
  await expect(page.getByRole('heading', { name: 'Die falschen Etiketten' })).toBeVisible()
  await expect(page.locator('.answer-number')).toHaveValue('2')
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Die falschen Etiketten' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Hinweis anzeigen (2/2)' })).toBeVisible()
  await page.getByLabel('Sprache', { exact: true }).selectOption('en')

  for (const level of difficulties) {
    await page.getByLabel('Difficulty', { exact: true }).selectOption(level)
    for (const chapter of chapters) {
      const puzzle = chapter.puzzles[level]
      await test.step(puzzle.id, async () => {
        if (!page.url().endsWith(`#chapter/${chapter.id}`)) await page.goto(`/#chapter/${chapter.id}`)
        if (level !== 'easy') await page.getByRole('button', { name: /^Play this puzzle/ }).click()
        await expect(page.getByRole('heading', { name: puzzle.title.en, exact: true })).toBeVisible()
        await solve(page, puzzle)
        if (chapter.portrait) await expect(page.getByRole('img', { name: chapter.portrait.alt.en })).toBeVisible()
        if (puzzle.visual === 'pooling') {
          await page.getByLabel(/^Sample number/).fill('1000')
          await expect(page.locator('.pool-results > div')).toHaveCount(10)
          await expect(page.locator('.solution-visual code')).toHaveText('1111101000')
        }
        if (puzzle.visual === 'races') {
          for (let count = 0; count < 6; count++) await page.getByRole('button', { name: /^Show next race/ }).click()
          await expect(page.locator('.race-results li')).toHaveCount(7)
        }
      })
    }
  }

  await page.locator('.completed-station').getByRole('link', { name: 'Journey summary' }).click()
  await expect(page.getByRole('heading', { name: 'Curiosity Unlocked.' })).toBeVisible()
  await expect(page.getByText('The Completionist', { exact: false })).toBeVisible()
  await expect(page.getByText('Master of Logic', { exact: false })).toBeVisible()
  await expect(page.locator('.journey-results td').filter({ hasText: 'Puzzle solved' })).toHaveCount(30)
  const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), storageKey)
  expect(stored.attempts['the-beginning:easy'].errors).toBe(1)
  expect(stored.attempts['the-beginning:easy'].hints).toBe(1)
  expect(stored.attempts['the-beginning:easy'].ms).toBeGreaterThan(0)
  await page.goto('/#journey')
  await page.getByRole('link', { name: 'Photo album' }).click()
  await expect(page.getByRole('heading', { name: 'Photo album' })).toBeVisible()
  const portraits = page.locator('.photo-album img')
  await expect(portraits).toHaveCount(chapters.filter((chapter) => chapter.portrait).length)
  for (const portrait of await portraits.all()) await portrait.evaluate((image: HTMLImageElement) => image.decode())
  expect(errors).toEqual([])
})

test('legacy saves, skipping, mobile and CV download work in German', async ({ page }) => {
  await page.addInitScript((key) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, '{"completed":"solved","hints":2}')
  }, legacyPrefix + 'the-beginning')
  await page.setViewportSize({ width: 320, height: 790 })
  await page.goto('/#journey')
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '1')
  await page.getByLabel('Language', { exact: true }).selectOption('de')
  await expect(page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link')).toHaveText(['Reisekarte', 'Lebenslauf ansehen'])
  await page.getByLabel('Schwierigkeit', { exact: true }).selectOption('medium')
  await page.goto('/#chapter/team-player')
  await expect(page.getByRole('heading', { name: 'Die Siebenmeter' })).toBeVisible()
  await page.getByRole('button', { name: 'Rätsel überspringen und Lösung anzeigen' }).click()
  await expect(page.getByText('Übersprungen', { exact: true })).toBeVisible()
  await expect(page.getByText('10 war meine erste Rückennummer im Handball.')).toBeVisible()
  await expect(page.locator('.chapter-portrait')).toHaveCount(0)
  await page.goto('/#notebook')
  await expect(page.getByRole('heading', { name: 'Fotoalbum' })).toBeVisible()
  await expect(page.locator('.photo-album img')).toHaveCount(1)
  await expect(page.getByRole('img', { name: 'Phillip draußen mit roter Jacke und Strickmütze' })).toBeVisible()
  await page.goto('/#chapter/team-player')
  await page.getByLabel('Schwierigkeit', { exact: true }).selectOption('hard')
  await expect(page.getByRole('heading', { name: 'Abgeschlossen' })).toBeVisible()
  await page.goto('/#summary')
  await expect(page.locator('.journey-results td').filter({ hasText: 'Übersprungen' })).toHaveCount(1)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)

  await page.goto('/#cv')
  await expect(page.getByRole('heading', { name: 'Phillip Spancken' })).toBeVisible()
  const downloadWait = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Lebenslauf herunterladen · PDF' }).click()
  const download = await downloadWait
  expect(download.suggestedFilename()).toBe('Phillip-Spancken-CV-de.pdf')
  expect(await download.failure()).toBeNull()

  await page.goto('/#summary')
  page.once('dialog', (dialog) => dialog.dismiss())
  await page.getByRole('button', { name: 'Reise zurücksetzen' }).click()
  await expect(page.locator('.journey-results td').filter({ hasText: 'Übersprungen' })).toHaveCount(1)
  page.once('dialog', (dialog) => dialog.accept())
  await page.getByRole('button', { name: 'Reise zurücksetzen' }).click()
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '0')
  await page.reload()
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '0')
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
})
