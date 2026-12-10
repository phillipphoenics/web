import type { NumberPuzzle } from './types.ts'

export function numberMatches(puzzle: NumberPuzzle, input: string) {
  const clean = input.trim().replace(/\s+/gu, '').replace(/−/g, '-')
  const hasPercent = clean.endsWith('%')
  if (hasPercent && !puzzle.percent) return false
  const value = clean.replace(/%$/, '')
  const candidates: number[] = []
  const number = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/
  if (number.test(value)) candidates.push(Number(value.replace(',', '.')))
  if (!puzzle.percent && /^[+-]?\d{1,3}(?:[.,]\d{3})+$/.test(value)) {
    candidates.push(Number(value.replace(/[.,]/g, '')))
  }
  const parts = value.split('/')
  const [numerator, denominator] = parts
  if (parts.length === 2 && number.test(numerator) && number.test(denominator)) {
    candidates.push(Number(numerator.replace(',', '.')) / Number(denominator.replace(',', '.')))
  }
  if (puzzle.percent && !hasPercent) candidates.push(...candidates.filter((n) => Math.abs(n) <= 1).map((n) => n * 100))
  return candidates.some((n) => Number.isFinite(n) && Math.abs(n - puzzle.expected) <= (puzzle.tolerance ?? 0.000001))
}

export type Deviation = -1 | 1
export type ScaleSide = 'left' | 'right' | 'off'
export interface BallCase { ball: number; deviation: Deviation }

export const ballCases: readonly BallCase[] = Array.from({ length: 12 }, (_, index) => ([
  { ball: index + 1, deviation: -1 as const }, { ball: index + 1, deviation: 1 as const },
])).flat()

export function weighing(left: readonly number[], right: readonly number[], scenario: BallCase): number {
  return scenario.deviation * (Number(left.includes(scenario.ball)) - Number(right.includes(scenario.ball)))
}

export function remainingCases(cases: readonly BallCase[], left: readonly number[], right: readonly number[], result: number) {
  return cases.filter((scenario) => weighing(left, right, scenario) === result)
}

export function validQueens(squares: readonly number[]) {
  if (squares.length !== 8 || squares.some((square) => !Number.isInteger(square) || square < 0 || square >= 64)) return false
  const positions = squares.map((square) => ({ row: Math.floor(square / 8), col: square % 8 }))
  return ['row', 'col', 'ascending', 'descending'].every((direction) => {
    const lines = positions.map(({ row, col }) => {
      switch (direction) {
        case 'row': return row
        case 'col': return col
        case 'ascending': return row + col
        default: return row - col
      }
    })
    return new Set(lines).size === 8
  })
}

export const gates = ['AND', 'OR', 'NAND', 'NOR'] as const
export type Gate = typeof gates[number]
export const inputPairs = [[0, 0], [0, 1], [1, 0], [1, 1]] as const

function gateValue(gate: Gate, a: number, b: number) {
  switch (gate) {
    case 'AND': return a & b
    case 'OR': return a | b
    case 'NAND': return 1 - (a & b)
    case 'NOR': return 1 - (a | b)
  }
}

export function networkValue(first: Gate, second: Gate, output: Gate, a: number, b: number) {
  return gateValue(output, gateValue(first, a, b), gateValue(second, a, b))
}

export function validXor(first: Gate, second: Gate, output: Gate) {
  return inputPairs.every(([a, b]) => networkValue(first, second, output, a, b) === (a ^ b))
}

export function poolResult(sample: number, bits = 10) {
  return Array.from({ length: bits }, (_, index) => Boolean(sample & (1 << index)))
}

export const nimStart = [3, 4, 5]
export const nimXor = (piles: readonly number[]) => piles.reduce((xor, pile) => xor ^ pile, 0)

export function optimalNimMove(piles: readonly number[]) {
  const sum = nimXor(piles)
  if (sum) {
    const index = piles.findIndex((stones) => (stones ^ sum) < stones)
    return { index, remove: piles[index] - (piles[index] ^ sum) }
  }
  const index = piles.findIndex((stones) => stones > 0)
  return index < 0 ? undefined : { index, remove: 1 }
}

export const takeStones = (piles: readonly number[], index: number, count: number) =>
  piles.map((stones, position) => position === index ? stones - count : stones)
