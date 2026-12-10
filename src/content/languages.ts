export type Language = 'en' | 'de'
export type Localised = Readonly<Record<Language, string>>
export const b = (en: string, de: string): Localised => ({ en, de })

export const difficulties = ['easy', 'medium', 'hard'] as const
export type Difficulty = typeof difficulties[number]
export const difficultyLabels = {
  easy: b('Easy', 'Leicht'),
  medium: b('Medium', 'Mittel'),
  hard: b('Hard', 'Schwer'),
}

export const difficultyTimes = { easy: '20–30', medium: '40–60', hard: '60–90' }
