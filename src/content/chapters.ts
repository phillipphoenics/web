import { b } from './languages.ts'
import type { Difficulty, Localised } from './languages.ts'
import { puzzleCatalogue } from '../puzzles/definitions.ts'
import type { Puzzle } from '../puzzles/types.ts'

export interface Fragment {
  word: string
  dots: number
  letter: number
}

interface ChapterPortrait {
  file: string
  alt: Localised
  focus?: string
  zoom?: number
}

type ChapterId = keyof typeof puzzleCatalogue

interface ChapterDefinition {
  id: ChapterId
  title: Localised
  mapTitle?: Localised
  symbol: string
  introduction: Localised
  connection: Localised
  fragment?: Fragment
  portrait?: ChapterPortrait
}

export type Chapter = ChapterDefinition & { puzzles: Record<Difficulty, Puzzle> }

const definitions: readonly ChapterDefinition[] = [
  {
    id: 'the-beginning', title: b('The Beginning', 'Der Anfang'), symbol: '✧',
    introduction: b('Every trail starts with a question. Begin with a puzzle that rewards looking at the clues in a different way.', 'Jede Reise beginnt mit einer Frage. Starte mit einem Rätsel, bei dem ein anderer Blick auf die Hinweise weiterhilft.'),
    connection: b('The first station is about my curiosity and enjoyment of puzzles.', 'Die erste Station steht für meine Neugier und Freude am Rätseln.'),
    fragment: { word: 'PRISM', dots: 4, letter: 3 },
    portrait: { file: 'the-beginning.webp', alt: b('Phillip outdoors in a red jacket and knit hat', 'Phillip draußen mit roter Jacke und Strickmütze'), focus: '51% 31%', zoom: 1.5 },
  },
  {
    id: 'team-player', title: b('Team Player', 'Teamspieler'), symbol: '◉',
    introduction: b('Step into the sports hall. The next puzzle takes its cues from tournaments, throws, and the locker room.', 'Betritt die Sporthalle. Das nächste Rätsel dreht sich um Turniere, Würfe oder die Umkleide.'),
    connection: b('Counting outcomes and looking for patterns are ways to think through decisions in sport.', 'Mögliche Ergebnisse zu zählen und Muster zu erkennen hilft auch bei Entscheidungen im Sport.'),
    portrait: { file: 'team-player.webp', alt: b('Phillip in a purple jersey in a sports hall', 'Phillip in einem violetten Trikot in einer Sporthalle'), focus: '53% 25%', zoom: 1.72 },
  },
  {
    id: 'economics', title: b('The Economist', 'Der Ökonom'), symbol: '≋',
    introduction: b('Economics was the first stop in my studies. Here, the numbers depend on the decisions people make.', 'Wirtschaftswissenschaften waren meine erste Station im Studium. Hier hängen die Zahlen von den Entscheidungen der Beteiligten ab.'),
    connection: b('This station connects to my first academic field through choices, risk, and other people’s decisions.', 'Diese Station verbindet mein erstes Studienfach mit Entscheidungen, Risiken und dem Verhalten anderer.'),
    fragment: { word: 'SCARCITY', dots: 1, letter: 2 },
    portrait: { file: 'economics.webp', alt: b('Phillip holding an ice-cream cone on a narrow stone street', 'Phillip mit einer Eiswaffel in einer schmalen Steingasse'), focus: '33% 65%', zoom: 1.47 },
  },
  {
    id: 'discovering-mathematics', title: b('A Curious Mind', 'Ein neugieriger Kopf'), mapTitle: b('Mathematics', 'Mathematik'), symbol: '∿',
    introduction: b('Mathematical puzzles helped change the course of my studies. Look for structure beneath the surface of the next problem.', 'Mathematische Rätsel haben meinen Studienweg verändert. Suche nach der Struktur hinter der nächsten Aufgabe.'),
    connection: b('A useful representation can make a difficult mathematical puzzle easier to see.', 'Eine passende Darstellung kann die Struktur eines schwierigen mathematischen Rätsels sichtbar machen.'),
    fragment: { word: 'SERIES', dots: 7, letter: 4 },
    portrait: { file: 'discovering-mathematics.webp', alt: b('Phillip partway up an indoor climbing wall', 'Phillip an einer Kletterwand in der Halle') },
  },
  {
    id: 'physics-and-biology', title: b('Exploring Nature', 'Die Natur erkunden'), symbol: '◒',
    introduction: b('The natural sciences brought new questions about how systems change and what we can infer from a simple model.', 'Die Naturwissenschaften warfen für mich neue Fragen auf. Wie verändern sich Systeme, und was verrät uns ein einfaches Modell?'),
    connection: b('A simple model helps make specific predictions from clear rules and assumptions.', 'Ein einfaches Modell hilft, aus klaren Regeln und Annahmen konkrete Vorhersagen abzuleiten.'),
    fragment: { word: 'ENERGY', dots: 9, letter: 6 },
  },
  {
    id: 'discovering-programming', title: b('Learning to Code', 'Programmieren lernen'), symbol: '⌘',
    introduction: b('Trace an instruction, narrow a search, or find something that stays unchanged after every move.', 'Verfolge eine Anweisung, grenze eine Suche ein oder finde heraus, was nach jedem Zug unverändert bleibt.'),
    connection: b('Programming made it possible for me to express a problem as a sequence of precise operations.', 'Mit Programmieren kann ich ein Problem als Folge genauer Operationen ausdrücken.'),
    fragment: { word: 'ROUTE', dots: 2, letter: 3 },
  },
  {
    id: 'applied-bioinformatics', title: b('Decoding Life', 'Leben entschlüsseln'), symbol: '⋈',
    introduction: b('Treat biological sequences and signatures as information. What can you deduce from the possible combinations?', 'Betrachte biologische Sequenzen und Signaturen als Information. Was lässt sich aus den möglichen Kombinationen ableiten?'),
    connection: b('Bioinformatics often turns a biological question into a problem about information and its representation.', 'Bioinformatik übersetzt biologische Fragen oft in Probleme über Information und ihre Darstellung.'),
    fragment: { word: 'SEQUENCE', dots: 6, letter: 1 },
  },
  {
    id: 'industrial-data-science', title: b('From Theory to Practice', 'Von der Theorie zur Praxis'), mapTitle: b('Data Science', 'Datenanalyse'), symbol: '⌁',
    introduction: b('The next problem uses fictional machine data. Decide what the observations can tell you.', 'Das nächste Rätsel nutzt fiktive Maschinendaten. Entscheide, was du aus den Beobachtungen ableiten kannst.'),
    connection: b('My work at SCHOTT connected data analysis and machine learning with industrial maintenance.', 'Meine Arbeit bei SCHOTT verband Datenanalyse und maschinelles Lernen mit industrieller Wartung.'),
    fragment: { word: 'PRESSURE', dots: 3, letter: 2 },
  },
  {
    id: 'computational-neuroscience', title: b('Inside the Brain', 'Ein Blick ins Gehirn'), symbol: '✳',
    introduction: b('Explore what small models of neurons can explain about activity and computation.', 'Erkunde, was kleine Neuronenmodelle über Aktivität und Rechenprozesse erklären können.'),
    connection: b('Neural models are one way to ask how simple units can produce collective behaviour.', 'Neuronale Modelle helfen zu untersuchen, wie einfache Einheiten ein gemeinsames Verhalten hervorbringen.'),
    fragment: { word: 'PLASTICITY', dots: 8, letter: 5 },
  },
  {
    id: 'the-next-chapter', title: b('The Next Move', 'Der nächste Zug'), symbol: '✦',
    introduction: b('The last station borrows from chess and strategy games. Look ahead and decide what move to make.', 'Die letzte Station greift Schach und Strategiespiele auf. Denke voraus und entscheide, welchen Zug du machst.'),
    connection: b('I like games that reward thinking ahead. The same curiosity helps shape the questions I want to explore next.', 'Ich mag Spiele, die vorausschauendes Denken belohnen. Dieselbe Neugier prägt die Fragen, denen ich als Nächstes nachgehen möchte.'),
    fragment: { word: 'COURT', dots: 5, letter: 2 },
  },
]

export const chapters: readonly Chapter[] = definitions.map((chapter) => ({ ...chapter, puzzles: puzzleCatalogue[chapter.id] }))
