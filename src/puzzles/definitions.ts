import { b, difficulties } from '../content/languages.ts'
import type { Difficulty } from '../content/languages.ts'
import type { Choice, Puzzle, PuzzleDefinition } from './types.ts'

const yesNo = [
  { id: 'yes', label: b('Yes', 'Ja') },
  { id: 'no', label: b('No', 'Nein') },
] satisfies Choice[]

function chapterPuzzles(chapterId: string, ...definitions: [PuzzleDefinition, PuzzleDefinition, PuzzleDefinition]) {
  const variants = definitions.map((definition, index) => {
    const difficulty = difficulties[index]
    return [difficulty, { ...definition, chapterId, difficulty, id: `${chapterId}:${difficulty}` }]
  })
  return Object.fromEntries(variants) as Record<Difficulty, Puzzle>
}

export const puzzleCatalogue = {
  'the-beginning': chapterPuzzles('the-beginning',
    {
      kind: 'number', expected: 1, minutes: 2,
      title: b('The Wrong Labels', 'Die falschen Etiketten'),
      prompt: b('One crate contains only apples, another only pears, and the third a mix. The crates are labelled “Apples”, “Pears”, and “Mixed”, and every label is wrong. What is the fewest pieces of fruit you need to draw to label all three correctly?', 'Eine Kiste enthält nur Äpfel, eine nur Birnen und eine eine Mischung. Die Etiketten lauten „Äpfel“, „Birnen“ und „Gemischt“. Alle drei sind falsch. Wie viele Früchte musst du mindestens ziehen, um alle Kisten richtig zu beschriften?'),
      hints: [
        b('Pick the crate whose contents can be determined by either fruit.', 'Suche die Kiste, deren Inhalt sich mit jeder der beiden Früchte bestimmen lässt.'),
        b('The crate labelled “Mixed” contains only one kind of fruit.', 'Die Kiste mit dem Etikett „Gemischt“ enthält nur eine Obstsorte.'),
      ],
      explanation: b('Draw one fruit from “Mixed”. If it is an apple, that crate contains only apples. “Pears” then has to be mixed, leaving only pears for “Apples”. A pear works the same way with the roles reversed. With zero draws, both arrangements are possible.', 'Ziehe eine Frucht aus „Gemischt“. Ist es ein Apfel, enthält die Kiste nur Äpfel. „Birnen“ muss dann die Mischung enthalten, und in „Äpfel“ sind nur Birnen. Ziehst du eine Birne, sind die Rollen vertauscht. Ohne Ziehen bleiben beide Anordnungen möglich.'),
    },
    {
      kind: 'number', expected: 17, minutes: 5,
      title: b('The Bridge', 'Die Brücke'),
      prompt: b('Four people need 1, 2, 7, and 10 minutes to cross a bridge. At most two can cross at once. The shared torch must be carried on every crossing, and a pair moves at the slower person’s speed. In how many minutes can all four cross, starting on the same side?', 'Vier Personen brauchen 1, 2, 7 und 10 Minuten für eine Brückenüberquerung. Höchstens zwei gehen gleichzeitig. Bei jeder Überquerung müssen sie dieselbe Taschenlampe mitführen. Ein Paar ist so schnell wie seine langsamere Person. In wie vielen Minuten können alle die Brücke überqueren, wenn sie auf derselben Seite starten?'),
      hints: [
        b('Consider whether the two slowest people cross together or separately.', 'Überlege, ob die beiden langsamsten Personen gemeinsam oder getrennt hinübergehen.'),
        b('Send the two fastest across first so one can wait on the far side.', 'Schicke zuerst die beiden Schnellsten hinüber, damit eine Person auf der anderen Seite wartet.'),
        b('After the slow pair crosses, the second-fastest person can bring the torch back.', 'Nach der Überquerung des langsamen Paars kann die zweitschnellste Person die Lampe zurückbringen.'),
      ],
      explanation: b('Send 1 and 2 across (2), return 1 (1), send 7 and 10 across (10), return 2 (2), then send 1 and 2 across (2): 17 minutes. If 7 and 10 cross separately, the two slow crossings plus two returns and the remaining crossing cost at least 21. Crossing together needs the two fast crossings and both fast return trips to place and recover the torch, costing at least 17.', '1 und 2 gehen hinüber (2), 1 zurück (1), 7 und 10 hinüber (10), 2 zurück (2), 1 und 2 erneut hinüber (2): 17 Minuten. Gehen 7 und 10 getrennt, kosten ihre Überquerungen, zwei Rückwege und die dritte Überquerung mindestens 21 Minuten. Gehen sie gemeinsam, brauchen die beiden schnellen Personen mindestens die gezeigten Hin- und Rückwege, zusammen also 17 Minuten.'),
    },
    {
      kind: 'scale', minutes: 12,
      title: b('The Twelve Balls', 'Die zwölf Kugeln'),
      prompt: b('Exactly one of twelve identical-looking balls is heavier or lighter than the other eleven. Use at most three weighings on the balance to identify the ball and its deviation. Select a ball to cycle it between the left pan, right pan, and off the scale.', 'Genau eine von zwölf gleich aussehenden Kugeln ist schwerer oder leichter als die anderen. Finde sie und ihre Abweichung mit höchstens drei Wägungen auf der Balkenwaage. Wähle eine Kugel an, um sie zwischen linker Schale, rechter Schale und Ablage zu bewegen.'),
      hints: [
        b('A weighing has three possible outcomes. Split the suspects as evenly as you can.', 'Eine Wägung hat drei mögliche Ausgänge. Teile die Verdachtsfälle möglichst gleichmäßig auf.'),
        b('Start with balls 1–4 against balls 5–8. If it balances, you have eight known normal balls.', 'Beginne mit Kugeln 1–4 gegen 5–8. Herrscht Gleichgewicht, kennst du acht normale Kugeln.'),
        b('If 1–4 are heavier, weigh 1, 2, 5 against 3, 6, 9. Mirror that plan if 5–8 are heavier.', 'Wenn 1–4 schwerer sind, wiege 1, 2, 5 gegen 3, 6, 9. Spiegle den Plan, wenn 5–8 schwerer sind.'),
      ],
      explanation: b('Start with 1–4 against 5–8. If balanced, weigh 9, 10, 11 against three normal balls. A balance singles out 12, which you compare with a normal ball. Otherwise 9, 10, and 11 are suspects with the same deviation. Compare 9 with 10 to distinguish them. If 1–4 are heavier on the first weighing, weigh 1, 2, 5 against 3, 6, 9. Left heavy leaves 1 heavy, 2 heavy, or 6 light, so compare 1 with 2. Right heavy leaves 3 heavy or 5 light, so compare 3 with 9. A balance leaves 4 heavy, 7 light, or 8 light, so compare 7 with 8. If 5–8 were heavier initially, exchange the two original groups in this plan.', 'Beginne mit 1–4 gegen 5–8. Bei Gleichgewicht wiege 9, 10, 11 gegen drei normale Kugeln. Bei erneutem Gleichgewicht ist 12 verdächtig. Vergleiche sie mit einer normalen Kugel. Andernfalls haben die Verdachtsfälle 9, 10, 11 dieselbe Abweichungsrichtung. Vergleiche 9 und 10. Waren anfangs 1–4 schwerer, wiege 1, 2, 5 gegen 3, 6, 9. Links schwerer lässt 1 schwer, 2 schwer oder 6 leicht übrig. Vergleiche 1 mit 2. Rechts schwerer lässt 3 schwer oder 5 leicht übrig. Vergleiche 3 mit 9. Gleichgewicht lässt 4 schwer, 7 leicht oder 8 leicht übrig. Vergleiche 7 mit 8. Waren anfangs 5–8 schwerer, vertausche die beiden ersten Gruppen in diesem Plan.'),
    },
  ),
  'team-player': chapterPuzzles('team-player',
    {
      kind: 'number', expected: 28, minutes: 2,
      title: b('The Tournament', 'Das Turnier'),
      prompt: b('Eight handball teams enter a tournament. Every pair of teams plays exactly once. How many matches take place?', 'Acht Handballmannschaften nehmen an einem Turnier teil. Jedes Mannschaftspaar spielt genau einmal gegeneinander. Wie viele Spiele finden statt?'),
      hints: [b('How many opponents does each team have?', 'Wie viele Gegner hat jede Mannschaft?'), b('If every team counts its games, each match appears on two lists.', 'Zählt jede Mannschaft ihre Spiele, erscheint jede Begegnung auf zwei Listen.')],
      explanation: b('Each of eight teams has seven opponents. Divide 8 × 7 by two because each match belongs to two teams. That gives 28.', 'Jede der acht Mannschaften hat sieben Gegner. Teile 8 × 7 durch zwei, da jedes Spiel zu zwei Mannschaften gehört. Das ergibt 28.'),
    },
    {
      kind: 'number', expected: 89.6, percent: true, tolerance: 0.1, minutes: 5,
      title: b('The Penalty Throws', 'Die Siebenmeter'),
      prompt: b('A handball player scores each of three independent penalty throws with probability 80%. What is the probability of scoring at least twice, as a percentage?', 'Ein Handballspieler verwandelt jeden von drei unabhängigen Siebenmetern mit 80 % Wahrscheinlichkeit. Wie hoch ist in Prozent die Wahrscheinlichkeit für mindestens zwei Treffer?'),
      hints: [b('Count both exactly two and exactly three goals.', 'Zähle sowohl genau zwei als auch genau drei Treffer.'), b('The single miss can happen on any of the three throws.', 'Der eine Fehlwurf kann bei jedem der drei Würfe auftreten.')],
      explanation: b('Exactly two goals has probability 3 × 0.8² × 0.2 = 0.384. Three goals has probability 0.8³ = 0.512. The outcomes are disjoint, so the total is 0.896, or 89.6%.', 'Genau zwei Treffer haben die Wahrscheinlichkeit 3 × 0,8² × 0,2 = 0,384. Drei Treffer haben die Wahrscheinlichkeit 0,8³ = 0,512. Die Ereignisse schließen einander aus. Die Summe ist 0,896, also 89,6 %.'),
    },
    {
      kind: 'number', expected: 10, minutes: 6,
      title: b('The Locker Room', 'Die Umkleide'),
      prompt: b('Lockers 1–100 all start closed. Player 1 flips every locker’s state. Player 2 flips the multiples of 2, player 3 the multiples of 3, and so on through player 100. How many lockers end up open?', 'Die Schließfächer 1–100 sind anfangs geschlossen. Spieler 1 ändert den Zustand jedes Fachs. Spieler 2 ändert alle Vielfachen von 2, Spieler 3 alle Vielfachen von 3 und so weiter bis Spieler 100. Wie viele Fächer bleiben offen?'),
      hints: [b('Which players change locker 12?', 'Welche Spieler ändern den Zustand von Fach 12?'), b('Most divisors pair up, such as 3 and 4 for 12. When can a pair collapse into one number?', 'Die meisten Teiler bilden Paare wie 3 und 4 bei 12. Wann bestehen beide Hälften eines Paars aus derselben Zahl?')],
      explanation: b('Locker n is flipped once for each divisor of n. Divisors pair as d and n/d except for the square root of a perfect square. Only those lockers have an odd number of flips. The squares from 1² to 10² give 10 open lockers.', 'Fach n wird für jeden Teiler von n einmal umgeschaltet. Teiler bilden Paare d und n/d. Bei Quadratzahlen steht die Quadratwurzel allein da. Nur diese Fächer wechseln ihren Zustand ungerade oft. Von 1² bis 10² bleiben 10 offen.'),
    },
  ),
  economics: chapterPuzzles('economics',
    {
      kind: 'number', expected: 4, percent: true, minutes: 2,
      title: b('The Investment', 'Die Anlage'),
      prompt: b('An investment gains 20%, then loses 20% of its new value. What is the total percentage loss relative to the original investment?', 'Eine Anlage gewinnt 20 % an Wert und verliert anschließend 20 % ihres neuen Werts. Wie hoch ist der gesamte prozentuale Verlust relativ zum Ausgangswert?'),
      hints: [b('Imagine you started with 100 units.', 'Stelle dir einen Ausgangswert von 100 Einheiten vor.'), b('The second percentage applies to 120 units.', 'Die zweite Prozentangabe bezieht sich auf 120 Einheiten.')],
      explanation: b('The factors multiply. 100 × 1.2 × 0.8 = 96, a loss of 4 out of 100, or 4%.', 'Die Faktoren werden multipliziert. 100 × 1,2 × 0,8 = 96. Du verlierst 4 von 100 Einheiten, also 4 %.'),
    },
    {
      kind: 'doors', minutes: 5,
      title: b('The Three Doors', 'Die drei Türen'),
      prompt: b('A prize is hidden uniformly at random behind one of three doors. Pick a door. The host knows where the prize is, always opens a different door with no prize, and always offers you the chance to switch. If either losing door can be opened, the host picks randomly. Which strategy maximises your chance of winning?', 'Ein Gewinn steckt mit gleicher Wahrscheinlichkeit hinter einer von drei Türen. Wähle eine Tür. Der Moderator kennt das Versteck, öffnet immer eine andere leere Tür und bietet stets den Wechsel an. Kann er unter zwei leeren Türen wählen, entscheidet er zufällig. Welche Strategie maximiert deine Gewinnchance?'),
      hints: [b('Your first choice was made before the host opened anything.', 'Du hast deine erste Wahl getroffen, bevor der Moderator eine Tür geöffnet hat.'), b('Consider what switching does whenever your first choice was wrong.', 'Überlege, was beim Wechsel passiert, wenn deine erste Wahl falsch war.')],
      explanation: b('Switch. Your first choice wins with probability 1/3. In the other 2/3 of cases, the host removes the only other losing door, so switching takes you to the prize. The strategy improves the odds. A single round can still be lost.', 'Wechsle. Deine erste Wahl gewinnt mit Wahrscheinlichkeit 1/3. In den übrigen 2/3 der Fälle entfernt der Moderator die einzige andere leere Tür. Der Wechsel führt dann zum Gewinn. Die Strategie verbessert die Chance. Eine einzelne Runde kannst du trotzdem verlieren.'),
    },
    {
      kind: 'number', expected: 0, minutes: 7,
      title: b('The Beauty Contest', 'Der Schönheitswettbewerb'),
      prompt: b('One hundred players choose whole numbers from 0 to 100. The closest to two thirds of the average wins, sharing the prize in a tie. In the idealised continuous model, players repeatedly refine the upper bound they expect others to use. Ignore integer rounding in that model. What value does this upper bound approach?', 'Hundert Personen wählen ganze Zahlen von 0 bis 100. Wer zwei Dritteln des Durchschnitts am nächsten kommt, gewinnt. Bei Gleichstand wird geteilt. In einem idealisierten kontinuierlichen Modell verfeinern alle wiederholt die obere Grenze, die sie von den anderen erwarten. Ignoriere Rundung auf ganze Zahlen in diesem Modell. Gegen welchen Wert läuft diese obere Grenze?'),
      hints: [b('How large could the target be even if everyone picked 100?', 'Wie groß wäre der Zielwert höchstens, wenn alle 100 wählen?'), b('Apply your first upper bound again, this time assuming everybody reasons the same way.', 'Wende deine erste obere Grenze erneut an, wenn alle anderen genauso überlegen.')],
      explanation: b('The average starts at most at 100, so the target is at most 100 × 2/3. If all reason the same way, the next upper bound is 100 × (2/3)². Iterating yields a geometric sequence tending to zero. This is a game-theoretic example of recursively reasoning about other players’ reasoning.', 'Der Durchschnitt ist höchstens 100. Der Zielwert liegt daher bei höchstens 100 × 2/3. Denken alle gleich, lautet die nächste obere Grenze 100 × (2/3)². Die geometrische Folge konvergiert gegen null. Das ist ein spieltheoretisches Beispiel für rekursives Denken über die Entscheidungen anderer.'),
    },
  ),
  'discovering-mathematics': chapterPuzzles('discovering-mathematics',
    {
      kind: 'number', expected: 65, minutes: 2,
      title: b('The Next Number', 'Die nächste Zahl'),
      prompt: b('Find the next term of 2, 3, 5, 9, 17, 33, … assuming the jumps follow the same multiplicative rule.', 'Bestimme den nächsten Wert von 2, 3, 5, 9, 17, 33, … Es gilt für die Sprünge stets dieselbe Multiplikationsregel.'),
      hints: [b('Compare neighbouring terms.', 'Vergleiche benachbarte Werte.'), b('The jumps are 1, 2, 4, 8, 16.', 'Die Sprünge sind 1, 2, 4, 8, 16.')],
      explanation: b('The difference doubles each time. The next difference is 32, so the next term is 33 + 32 = 65.', 'Die Differenz verdoppelt sich jedes Mal. Der nächste Sprung ist 32. Damit lautet der nächste Wert 33 + 32 = 65.'),
    },
    {
      kind: 'choice', options: yesNo, correct: 'no', board: 'domino', minutes: 4,
      title: b('The Mutilated Chessboard', 'Das verkürzte Schachbrett'),
      prompt: b('Two diagonally opposite corners are removed from an 8 × 8 chessboard. Can the remaining 62 squares be covered exactly by 31 dominoes, each covering two squares that share an edge?', 'Von einem 8 × 8 großen Schachbrett werden zwei diagonal gegenüberliegende Ecken entfernt. Lassen sich die übrigen 62 Felder genau mit 31 Dominosteinen bedecken, wenn jeder zwei Felder mit gemeinsamer Kante bedeckt?'),
      hints: [b('Look at the colours of the two removed squares.', 'Schau dir die Farben der beiden entfernten Felder an.'), b('Every legal domino covers one square of each colour.', 'Jeder zulässige Dominostein bedeckt ein Feld jeder Farbe.')],
      explanation: b('Both corners have the same colour, so the two colours occur 30 and 32 times. A domino always covers one of each. Thirty-one dominoes would require 31 squares of each colour, which is impossible.', 'Beide Ecken haben dieselbe Farbe. Damit gibt es 30 Felder der einen und 32 der anderen Farbe. Jeder Dominostein bedeckt je ein Feld beider Farben. Für 31 Steine wären deshalb 31 Felder jeder Farbe nötig.'),
    },
    {
      kind: 'number', expected: 312211, minutes: 6,
      title: b('An Unusual Sequence', 'Eine ungewöhnliche Folge'),
      prompt: b('Find the next term of 1, 11, 21, 1211, 111221, … . The same rule generates each term from the preceding string of digits.', 'Bestimme den nächsten Wert von 1, 11, 21, 1211, 111221, … Dieselbe Regel erzeugt jeden Wert aus der vorherigen Ziffernfolge.'),
      hints: [b('Consider the digits as a row of symbols.', 'Betrachte die Ziffern als Reihe von Symbolen.'), b('Split each term into runs of equal consecutive digits.', 'Teile jeden Wert in Gruppen gleicher aufeinanderfolgender Ziffern.'), b('A run of three ones contributes 31.', 'Eine Gruppe aus drei Einsen trägt 31 bei.')],
      explanation: b('Read the runs of 111221 from left to right: three ones (31), two twos (22), and one one (11). Join them to get 312211.', 'Lies die Gruppen von 111221 von links nach rechts: drei Einsen (31), zwei Zweien (22) und eine Eins (11). Zusammengesetzt ergibt das 312211.'),
    },
  ),
  'physics-and-biology': chapterPuzzles('physics-and-biology',
    {
      kind: 'number', expected: 59, minutes: 2,
      title: b('The Bacterial Culture', 'Die Bakterienkultur'),
      prompt: b('In a simplified model, a bacterial population doubles every minute. It fills the dish after 60 minutes. After how many minutes was the dish half full?', 'In einem vereinfachten Modell verdoppelt sich eine Bakterienpopulation jede Minute. Nach 60 Minuten ist die Schale voll. Nach wie vielen Minuten war sie halb voll?'),
      hints: [b('Start from the full dish and reason backwards.', 'Beginne bei der vollen Schale und denke rückwärts.'), b('Reversing one doubling halves the population.', 'Eine rückwärts betrachtete Verdopplung halbiert die Population.')],
      explanation: b('One minute before the dish is full, the population is half its final size. The dish was half full after 59 minutes.', 'Eine Minute bevor die Schale voll ist, hat die Population die Hälfte ihrer Endgröße. Die Schale war nach 59 Minuten halb voll.'),
    },
    {
      kind: 'choice', correct: 'bothThen', minutes: 5,
      title: b('The Burning Ropes', 'Die brennenden Seile'),
      prompt: b('Each of two ropes takes exactly 60 minutes to burn from one end. The burn rate varies along each rope. Which plan measures exactly 45 minutes?', 'Jedes von zwei Seilen braucht genau 60 Minuten, wenn es von einem Ende abbrennt. Die Brenngeschwindigkeit ist innerhalb der Seile ungleichmäßig. Welcher Plan misst genau 45 Minuten?'),
      options: [
        { id: 'fold', label: b('Burn one whole rope. Use three quarters of its length as the measuring point.', 'Verbrenne ein ganzes Seil und markiere den Punkt bei drei Vierteln seiner Länge.') },
        { id: 'bothThen', label: b('Light both ends of rope A and one end of rope B. When A is gone, light the other end of B.', 'Zünde Seil A an beiden Enden und Seil B an einem Ende an. Ist A ausgebrannt, zünde auch das andere Ende von B an.') },
        { id: 'bothLate', label: b('Light both ropes at one end. When either burns out, light the other end of the remaining rope.', 'Zünde beide Seile an einem Ende an. Sobald eines abgebrannt ist, zünde das freie Ende des anderen an.') },
      ],
      hints: [b('Think in terms of remaining burn time, since distance is unreliable.', 'Denke in verbleibender Brennzeit. Die Länge ist unzuverlässig.'), b('Burning from both ends halves the time required to use up a rope.', 'Das Abbrennen von beiden Enden halbiert die Zeit bis zum vollständigen Abbrennen.')],
      explanation: b('With both ends lit, A burns out in 30 minutes. B has 30 minutes of one-ended burn time left. Burning the remainder from both ends takes 15 more minutes, giving 45.', 'Mit zwei brennenden Enden ist A nach 30 Minuten verbraucht. B hat noch 30 Minuten Brennzeit von einem Ende aus. Brennt der Rest von beiden Enden, dauert es weitere 15 Minuten, insgesamt also 45.'),
    },
    {
      kind: 'number', expected: 14, minutes: 8,
      title: b('The Fragile Samples', 'Die empfindlichen Proben'),
      prompt: b('You have two identical fragile samples and a building with 100 floors. There is a highest safe floor, anywhere from 0 to 100. A sample survives a drop from that floor or lower and breaks above it. A surviving sample can be reused. What is the fewest drops needed in the worst case to find the highest safe floor?', 'Du hast zwei identische empfindliche Proben und ein Gebäude mit 100 Stockwerken. Die höchste sichere Etage liegt zwischen 0 und 100. Auf dieser Etage oder darunter bleibt eine Probe heil, darüber zerbricht sie. Eine intakte Probe ist erneut verwendbar. Wie viele Versuche brauchst du im schlimmsten Fall mindestens, um die höchste sichere Etage zu finden?'),
      hints: [b('Once one sample breaks, you must test the remaining interval from its lowest floor upward.', 'Nach dem ersten Bruch musst du im verbleibenden Bereich von unten nach oben testen.'), b('Each successful jump uses up one attempt. Make the next jump one floor smaller.', 'Jeder erfolgreiche Sprung verbraucht einen Versuch. Mache den nächsten Sprung um eine Etage kleiner.')],
      explanation: b('With k attempts, start at floor k, then increase by k−1, k−2, and so on. If the first sample breaks, the remaining attempts cover the gap with a linear search. Any larger gap could leave too many floors to check after a break. Thirteen attempts cover at most 13 × 14 / 2 = 91 floors. Fourteen cover 14 × 15 / 2 = 105, enough for all 100.', 'Bei k Versuchen beginnst du in Etage k. Danach gehst du k−1, k−2 und so weiter Etagen höher. Bricht die erste Probe, reichen die restlichen Versuche für eine lineare Prüfung der Lücke. Eine größere Lücke ließe nach einem Bruch zu viele Etagen offen. 13 Versuche decken höchstens 13 × 14 / 2 = 91 Etagen ab. 14 Versuche decken 14 × 15 / 2 = 105 ab und reichen damit für 100.'),
    },
  ),
  'discovering-programming': chapterPuzzles('discovering-programming',
    {
      kind: 'number', expected: 31, minutes: 2,
      title: b('The Algorithm', 'Der Algorithmus'),
      prompt: b('A program starts with x = 1 and runs x = 2 × x + 1 exactly four times. What is the final value of x?', 'Ein Programm startet mit x = 1 und führt viermal x = 2 × x + 1 aus. Welchen Wert hat x danach?'),
      hints: [b('Use the changed x at the start of every new step.', 'Verwende bei jedem neuen Schritt den aktualisierten Wert von x.'), b('The first two steps give 3 and 7.', 'Die ersten beiden Schritte ergeben 3 und 7.')],
      explanation: b('The successive values after the four steps are 3, 7, 15, and 31.', 'Die Werte nach den vier Schritten lauten 3, 7, 15 und 31.'),
    },
    {
      kind: 'number', expected: 10, minutes: 4,
      title: b('The Broken Version', 'Die fehlerhafte Version'),
      prompt: b('Among 1,024 ordered software versions there is a first broken version. Every later version is also broken. A test of one version returns either working or broken. At least one is broken. How many tests are necessary in the worst case to identify the first broken version?', 'Unter 1.024 geordneten Softwareversionen gibt es eine erste fehlerhafte Version. Jede spätere Version ist ebenfalls fehlerhaft. Ein Test einer Version liefert „funktioniert“ oder „fehlerhaft“. Mindestens eine ist fehlerhaft. Wie viele Tests sind im schlimmsten Fall nötig, um die erste fehlerhafte Version zu finden?'),
      hints: [b('A working result rules out every earlier version.', 'Eine funktionierende Version schließt alle früheren Versionen aus.'), b('Find a position that leaves at most half the candidates for either result.', 'Wähle eine Position, die bei beiden Ergebnissen höchstens die Hälfte der Kandidaten übrig lässt.')],
      explanation: b('Test the middle of the candidate interval. A working result moves the lower bound up; a broken result moves the upper bound down. Each test can distinguish at most two branches, so depth k can identify at most 2ᵏ versions. Binary search achieves depth 10 because 1,024 = 2¹⁰.', 'Teste die Mitte des Kandidatenintervalls. Bei „funktioniert“ steigt die untere Grenze, bei „fehlerhaft“ sinkt die obere. Jeder Test hat höchstens zwei Ausgänge. Tiefe k reicht daher für höchstens 2ᵏ Versionen. Binäre Suche erreicht Tiefe 10, denn 1.024 = 2¹⁰.'),
    },
    {
      kind: 'coins', minutes: 6,
      title: b('The Circular Puzzle', 'Das Münzrätsel'),
      prompt: b('Twenty-five coins form a circle. Thirteen show heads and twelve show tails. Every move flips exactly two distinct coins. Can you reach a position with all coins showing tails?', '25 Münzen liegen im Kreis. Dreizehn zeigen Kopf, zwölf Zahl. Pro Zug werden genau zwei verschiedene Münzen umgedreht. Kannst du einen Zustand erreichen, in dem alle Münzen Zahl zeigen?'),
      hints: [b('Track the number of heads after each move.', 'Beobachte nach jedem Zug die Anzahl der Köpfe.'), b('Flipping two equal faces changes the count by two. Flipping two different faces leaves it unchanged.', 'Zwei gleiche Seiten ändern die Anzahl um zwei. Zwei verschiedene Seiten ändern sie gar nicht.')],
      explanation: b('No. A move changes the number of heads by −2, 0, or +2. It starts at the odd number 13 and stays odd, so it cannot reach zero.', 'Nein. Ein Zug ändert die Zahl der Köpfe um −2, 0 oder +2. Sie startet bei der ungeraden Zahl 13 und bleibt ungerade. Null ist so unerreichbar.'),
    },
  ),
  'applied-bioinformatics': chapterPuzzles('applied-bioinformatics',
    {
      kind: 'number', expected: 1024, minutes: 2,
      title: b('The DNA Sequence', 'Die DNA-Sequenz'),
      prompt: b('How many different five-letter DNA strings can you write using the alphabet A, C, G, and T, with repetition allowed?', 'Wie viele DNA-Zeichenfolgen der Länge fünf lassen sich aus A, C, G und T bilden, wenn Wiederholungen erlaubt sind?'),
      hints: [b('Every position has four independent choices.', 'Für jede Position gibt es vier voneinander unabhängige Möglichkeiten.'), b('Extend each four-letter string by any of the four letters.', 'Hänge an jede Zeichenfolge der Länge vier einen der vier Buchstaben an.')],
      explanation: b('Multiply the four choices at each of the five positions. The result is 4⁵ = 1,024.', 'Multipliziere die vier Möglichkeiten an jeder der fünf Positionen. Das ergibt 4⁵ = 1.024.'),
    },
    {
      kind: 'number', expected: 50.7, tolerance: 0.25, percent: true, minutes: 6,
      title: b('The Genetic Signature', 'Die genetische Signatur'),
      prompt: b('In a toy model, each of 23 organisms independently draws a signature uniformly from 365 possible labels. Approximately what percentage of draws of the whole group contain at least one shared signature?', 'In einem Modell zieht jeder von 23 Organismen unabhängig und gleichverteilt eine von 365 möglichen Signaturen. In ungefähr wie viel Prozent aller Ziehungen der gesamten Gruppe kommt mindestens eine Signatur doppelt vor?'),
      hints: [b('Calculate the probability of no collisions first.', 'Berechne zuerst die Wahrscheinlichkeit, dass alle Signaturen verschieden sind.'), b('After one distinct draw, the next one has 364 safe choices out of 365.', 'Nach der ersten Ziehung bleiben für die zweite 364 von 365 Möglichkeiten ohne Übereinstimmung.')],
      explanation: b('The probability of all distinct signatures is 365/365 × 364/365 × … × 343/365. Subtracting from 1 gives about 50.7%. This is the birthday paradox with signatures in place of birthdays.', 'Die Wahrscheinlichkeit für ausschließlich verschiedene Signaturen ist 365/365 × 364/365 × … × 343/365. Von 1 abgezogen ergibt das etwa 50,7 %. Das ist das Geburtstagsparadoxon mit Signaturen anstelle von Geburtstagen.'),
    },
    {
      kind: 'number', expected: 10, minutes: 8, visual: 'pooling',
      title: b('The Mutated DNA Sample', 'Die mutierte DNA-Probe'),
      prompt: b('In an idealised model exactly one of 1,000 numbered samples has a marked mutation. A group test answers only whether the marked sample is in the group. You can choose overlapping groups, but must plan every test before seeing any result. What is the minimum number of tests, and which grouping achieves it?', 'In einem idealisierten Modell trägt genau eine von 1.000 nummerierten Proben eine markierte Mutation. Ein Gruppentest zeigt nur an, ob die markierte Probe zur Gruppe gehört. Die Gruppen dürfen sich überschneiden, müssen aber vor dem ersten Ergebnis feststehen. Wie viele Tests brauchst du mindestens und welche Gruppierung erreicht das?'),
      strategy: { correct: 'bits', choices: [
        { id: 'intervals', label: b('Divide all samples into disjoint intervals and test each interval.', 'Teile alle Proben in disjunkte Intervalle und teste jedes Intervall.') },
        { id: 'bits', label: b('Use one group for each position in a binary label.', 'Verwende eine Gruppe für jede Position eines Binäretiketts.') },
        { id: 'adapt', label: b('Test half of the samples and choose the next half from that result.', 'Teste die Hälfte der Proben und wähle die nächste Hälfte abhängig vom Ergebnis.') },
      ] },
      hints: [b('How many outcomes can a single test have?', 'Wie viele verschiedene Ergebnisse kann ein einzelner Test liefern?'), b('With k tests there are 2ᵏ possible result patterns.', 'Mit k Tests gibt es 2ᵏ unterschiedliche Ergebnismuster.'), b('Represent sample numbers as binary labels.', 'Stelle die Probennummern als Binäretiketten dar.')],
      explanation: b('Nine binary tests distinguish at most 512 cases, while ten can distinguish 1,024. Label samples 1 through 1,000 in binary and make a group for each bit position. A test is positive exactly when that bit of the unknown label is 1. The ten outcomes reconstruct its label. This is a mathematical model of a test that returns one bit.', 'Neun binäre Tests unterscheiden höchstens 512 Fälle, zehn dagegen 1.024. Schreibe die Nummern 1 bis 1.000 binär und bilde je eine Gruppe pro Bitposition. Ein Test ist genau dann positiv, wenn das zugehörige Bit der gesuchten Nummer 1 ist. Die zehn Ergebnisse ergeben das Etikett. Das ist ein mathematisches Modell für einen Test mit einem Bit Ergebnis.'),
    },
  ),
  'industrial-data-science': chapterPuzzles('industrial-data-science',
    {
      kind: 'choice', correct: 'median', minutes: 2,
      title: b('The Broken Sensor', 'Der fehlerhafte Sensor'),
      prompt: b('Five sensors measure the same temperature. They report 20, 21, 20, 19, and 100 degrees Celsius. Which statistic better represents a typical reading here?', 'Fünf Sensoren messen dieselbe Temperatur. Sie melden 20, 21, 20, 19 und 100 Grad Celsius. Welche Kennzahl beschreibt hier eine typische Messung besser?'),
      options: [{ id: 'mean', label: b('Mean', 'Mittelwert') }, { id: 'median', label: b('Median', 'Median') }],
      hints: [b('Sort the readings and look at the middle one.', 'Sortiere die Werte und betrachte den mittleren.'), b('One outlier pulls the mean strongly towards itself.', 'Ein Ausreißer zieht den Mittelwert stark in seine Richtung.')],
      explanation: b('The median is the middle sorted value, 20. The mean is 36 because the outlier at 100 contributes its full value to the sum.', 'Der Median ist der mittlere sortierte Wert, 20. Der Mittelwert beträgt 36, weil der Ausreißer 100 mit seinem vollen Wert in die Summe eingeht.'),
    },
    {
      kind: 'number', expected: 100 / 6, percent: true, tolerance: 0.2, minutes: 6,
      title: b('The False Alarm', 'Der Fehlalarm'),
      prompt: b('One percent of machines are defective. A model flags 99% of defective machines and also flags 5% of healthy machines. Approximately what percentage of flagged machines are actually defective?', 'Ein Prozent aller Maschinen ist defekt. Ein Modell meldet 99 % der defekten Maschinen, aber auch 5 % der intakten Maschinen. Wie viel Prozent der Maschinen mit Alarm sind ungefähr tatsächlich defekt?'),
      hints: [b('Imagine a population of 10,000 machines.', 'Rechne mit einer Grundgesamtheit von 10.000 Maschinen.'), b('Of 100 defective machines, 99 are flagged. Find the flagged count among the 9,900 healthy machines.', 'Von 100 defekten Maschinen lösen 99 einen Alarm aus. Berechne die Anzahl der Alarme unter den 9.900 intakten Maschinen.')],
      explanation: b('Of 10,000 machines, 99 are true positives and 0.05 × 9,900 = 495 are false positives. Among 594 alarms, 99 are true, giving 99/594 = 1/6, about 16.67%. This is Bayes’ theorem applied to an alarm.', 'Bei 10.000 Maschinen gibt es 99 richtige Alarme und 0,05 × 9.900 = 495 Fehlalarme. Von 594 Alarmen sind 99 richtig, also 99/594 = 1/6, ungefähr 16,67 %. Hier wird der Satz von Bayes auf einen Alarm angewandt.'),
    },
    {
      kind: 'number', expected: 7, minutes: 8, visual: 'races',
      title: b('The 25 Machines', 'Die 25 Maschinen'),
      prompt: b('Twenty-five machines have distinct constant speeds. A test compares at most five machines and returns only their relative ranking. What is the fewest tests that guarantees finding the three fastest, and which strategy achieves it?', '25 Maschinen haben verschiedene konstante Geschwindigkeiten. Ein Test vergleicht höchstens fünf Maschinen und liefert nur ihre relative Reihenfolge. Wie viele Tests brauchst du mindestens, um die drei schnellsten sicher zu finden, und welche Strategie erreicht das?'),
      strategy: { correct: 'winners', choices: [
        { id: 'winners', label: b('Race five groups, compare their winners, then compare the remaining top-three candidates.', 'Teste fünf Gruppen, vergleiche ihre Sieger und teste dann die verbliebenen Kandidaten für die ersten drei Plätze.') },
        { id: 'repeat', label: b('Race each group twice and compare the groups’ race times.', 'Teste jede Gruppe zweimal und vergleiche die Testzeiten der Gruppen.') },
        { id: 'final', label: b('Race the group winners only after the heats and take the first three of those.', 'Vergleiche nach den Gruppentests nur die Gruppensieger und nimm die drei besten davon.') },
      ] },
      hints: [b('A machine with three known faster machines cannot make the final three.', 'Eine Maschine mit drei bekannten schnelleren Maschinen scheidet für die ersten drei Plätze aus.'), b('After the group races, compare the five winners to rank the groups.', 'Vergleiche nach den Gruppentests die fünf Gruppensieger.'), b('Only the first three of group A, two of group B, and one of group C remain after ranking the winners.', 'Nach dem Vergleich der Sieger bleiben nur drei Kandidaten aus Gruppe A, zwei aus B und einer aus C.')],
      explanation: b('Race five groups of five, then race their winners. Rename the groups A through E by their winners’ order. A1 is fastest. For the other two places, only A2, A3, B1, B2, and C1 remain. Race those five. Seven is necessary in the worst case. Finding even the fastest requires six races because each race can eliminate at most four previously unbeaten machines. With exactly six, every race must eliminate four unbeaten machines, so no known loser is compared again. Suppose the first race winner also wins the sixth race. The two next fastest from that first race cannot have raced again. Either they or the runners-up in the sixth race could be second and third overall. Six races cannot always distinguish these cases.', 'Teste fünf Fünfergruppen und anschließend ihre Sieger. Nenne die Gruppen in der Reihenfolge ihrer Sieger A bis E. A1 ist die schnellste Maschine. Für die anderen beiden Plätze bleiben nur A2, A3, B1, B2 und C1. Vergleiche diese fünf im siebten Test. Im schlimmsten Fall sind sieben nötig: Schon die schnellste Maschine braucht sechs Tests, weil jeder Test höchstens vier bisher ungeschlagene Maschinen ausschließt. Bei genau sechs Tests müssen jedes Mal vier ungeschlagene Maschinen ausscheiden. Eine zuvor geschlagene Maschine kann also nicht erneut antreten. Nimm an, dass der Sieger des ersten Tests auch den sechsten Test gewinnt. Die beiden nächsten Maschinen aus dem ersten Test konnten nicht erneut antreten. Sie könnten insgesamt auf Platz zwei und drei liegen, ebenso die beiden nächsten Maschinen aus dem sechsten Test. Sechs Tests können diese Fälle nicht immer unterscheiden.'),
    },
  ),
  'computational-neuroscience': chapterPuzzles('computational-neuroscience',
    {
      kind: 'choice', correct: '110', minutes: 2,
      title: b('The Artificial Neuron', 'Das künstliche Neuron'),
      prompt: b('A neuron has three binary inputs with weights +1, +1, and −1, in that order. It fires when the weighted sum is at least 2. Which input combination makes it fire?', 'Ein Neuron besitzt drei binäre Eingänge mit Gewichten +1, +1 und −1, in dieser Reihenfolge. Es feuert ab einer gewichteten Summe von 2. Welche Eingangskombination lässt es feuern?'),
      options: ['110', '111', '101', '000'].map((value) => ({ id: value, label: b(`(${[...value].join(', ')})`, `(${[...value].join(', ')})`) })),
      hints: [b('Add each input multiplied by its weight.', 'Multipliziere jeden Eingang mit seinem Gewicht und addiere.'), b('The third input subtracts one when switched on.', 'Der dritte Eingang zieht im eingeschalteten Zustand eins ab.')],
      explanation: b('Both positive inputs must be on to reach 2. The inhibitory input must be off to avoid falling back to 1. The only combination is (1, 1, 0).', 'Beide positiven Eingänge müssen aktiv sein, um 2 zu erreichen. Der hemmende Eingang muss aus sein, damit die Summe nicht wieder auf 1 fällt. Nur (1, 1, 0) funktioniert.'),
    },
    {
      kind: 'number', expected: 6, minutes: 4,
      title: b('The Neural Equilibrium', 'Das neuronale Gleichgewicht'),
      prompt: b('A neuron’s activity follows x(t+1) = 0.5 × x(t) + 3. What value does it approach as time grows, starting from any finite real value?', 'Für die Aktivität eines Neurons gilt x(t+1) = 0,5 × x(t) + 3. Gegen welchen Wert nähert sie sich langfristig, wenn sie bei einer beliebigen endlichen reellen Zahl startet?'),
      hints: [b('At equilibrium the next value equals the current value.', 'Im Gleichgewicht ist der nächste Wert gleich dem aktuellen.'), b('Subtract the candidate equilibrium from both sides to see what happens to an error.', 'Ziehe den vermuteten Gleichgewichtswert auf beiden Seiten ab, um den Fehler über die Zeit zu verfolgen.')],
      explanation: b('A fixed point satisfies x = 0.5x + 3, giving x = 6. The deviation from 6 is halved at every step. That makes 6 a stable fixed point.', 'Ein Fixpunkt erfüllt x = 0,5x + 3. Daraus folgt x = 6. Die Abweichung von 6 halbiert sich bei jedem Schritt. Damit ist 6 ein stabiler Fixpunkt.'),
    },
    {
      kind: 'xor', minutes: 8,
      title: b('The XOR Network', 'Das XOR-Netz'),
      prompt: b('XOR should return 1 exactly when two binary inputs differ. Can one threshold neuron with weighted inputs and a bias do this? Choose your answer and build a network to match all four rows. Each hidden gate reads both inputs. The output gate reads both hidden gates.', 'XOR soll genau dann 1 ergeben, wenn sich zwei binäre Eingänge unterscheiden. Schafft das ein einzelnes Neuron mit Gewichten, Bias und Schwelle? Wähle deine Antwort und baue ein Netz, das alle vier Zeilen erfüllt. Beide verdeckten Gatter lesen beide Eingänge. Das Ausgabegatter liest die verdeckten Gatter.'),
      hints: [b('Plot the four input pairs as the corners of a square. One threshold means a straight boundary.', 'Zeichne die Eingabepaare als Ecken eines Quadrats. Eine Schwelle entspricht einer geraden Trennlinie.'), b('One hidden gate can detect at least one active input, and another can exclude both being active.', 'Ein verdecktes Gatter erkennt mindestens einen aktiven Eingang. Ein anderes schließt zwei aktive Eingänge aus.'), b('Combine the hidden results so both conditions have to hold.', 'Verknüpfe die verdeckten Ergebnisse so, dass beide Bedingungen gelten müssen.')],
      explanation: b('The positive XOR points sit on opposite corners of the square and cannot be separated from the other two by one line. An OR neuron reports at least one active input. A NAND neuron reports that the inputs are not both active. An AND output accepts a pair only when both conditions hold. Other networks that reproduce all four outputs work as well.', 'Die positiven XOR-Punkte liegen auf gegenüberliegenden Ecken und lassen sich mit einer einzelnen Geraden nicht von den übrigen trennen. ODER meldet mindestens einen aktiven Eingang. NAND meldet, dass nicht beide aktiv sind. UND akzeptiert ein Paar nur, wenn beide Bedingungen gelten. Andere Netze mit den vier richtigen Ausgaben funktionieren ebenfalls.'),
    },
  ),
  'the-next-chapter': chapterPuzzles('the-next-chapter',
    {
      kind: 'number', expected: 512, minutes: 2,
      title: b('The Chessboard and the Rice', 'Das Schachbrett und der Reis'),
      prompt: b('The first chessboard square holds one grain of rice. Each subsequent square holds twice as much as the previous one. How many grains are on the tenth square alone?', 'Auf dem ersten Feld eines Schachbretts liegt ein Reiskorn. Auf jedem weiteren Feld liegen doppelt so viele Körner wie auf dem vorherigen. Wie viele Reiskörner liegen allein auf dem zehnten Feld?'),
      hints: [b('On the first square you have not doubled yet.', 'Beim ersten Feld gab es noch keine Verdopplung.'), b('Count the doublings between square 1 and square 10.', 'Zähle die Verdopplungen von Feld 1 bis Feld 10.')],
      explanation: b('Reaching the tenth square from the first requires nine doublings. The tenth square holds 2⁹ = 512 grains.', 'Vom ersten bis zum zehnten Feld sind es neun Verdopplungen. Auf Feld zehn liegen 2⁹ = 512 Körner.'),
    },
    {
      kind: 'queens', minutes: 7,
      title: b('The Eight Queens', 'Die acht Damen'),
      prompt: b('Place eight queens on an 8 × 8 chessboard. No two may share a row, column, or diagonal. Select any square to add or remove a queen. Every valid arrangement is accepted.', 'Platziere acht Damen auf einem 8 × 8 großen Schachbrett. Keine zwei dürfen eine Reihe, Spalte oder Diagonale teilen. Wähle ein Feld an, um dort eine Dame zu setzen oder zu entfernen. Jede gültige Anordnung zählt.'),
      hints: [b('Place exactly one queen per row and per column.', 'Platziere genau eine Dame je Reihe und Spalte.'), b('Try one row at a time. If you run out of safe squares, move a queen in an earlier row.', 'Gehe Reihe für Reihe vor. Bleibt kein sicheres Feld, versetze eine Dame in einer früheren Reihe.')],
      explanation: b('Check row and column uniqueness. Two queens also attack each other if the absolute row difference equals the absolute column difference. One valid arrangement has columns 1, 5, 8, 6, 3, 7, 2, 4 in rows 1–8.', 'Prüfe, dass Reihen und Spalten jeweils nur einmal besetzt sind. Zwei Damen greifen sich außerdem an, wenn der Betrag der Reihendifferenz dem Betrag der Spaltendifferenz entspricht. Eine gültige Anordnung nutzt in den Reihen 1–8 die Spalten 1, 5, 8, 6, 3, 7, 2, 4.'),
    },
    {
      kind: 'nim', minutes: 8,
      title: b('The Game of Nim', 'Das Nim-Spiel'),
      prompt: b('There are three piles of 3, 4, and 5 stones. Each turn, take one or more stones from exactly one pile. Whoever takes the last stone wins. You play first against an optimal opponent. Find the winning opening and play the game through.', 'Es gibt drei Stapel mit 3, 4 und 5 Steinen. Pro Zug nimmst du einen oder mehrere Steine aus genau einem Stapel. Wer den letzten Stein nimmt, gewinnt. Du beginnst gegen einen optimalen Gegner. Finde den Gewinnzug und spiele die Partie zu Ende.'),
      hints: [b('Express the pile sizes in binary and compare columns.', 'Schreibe die Stapelgrößen binär und vergleiche die Spalten.'), b('Use XOR, which returns 1 in a column with an odd number of ones. Aim to leave zero XOR after your turn.', 'Nutze XOR. Eine Spalte mit einer ungeraden Anzahl Einsen ergibt 1. Hinterlasse nach deinem Zug eine XOR-Summe von null.'), b('4 XOR 5 is 1. Which size must the first pile have to make the total XOR zero?', '4 XOR 5 ist 1. Wie groß muss der erste Stapel sein, damit das gesamte XOR null wird?')],
      explanation: b('Remove two stones from the pile of three, leaving (1, 4, 5). Its bitwise XOR is zero. Any legal move from a zero-XOR position makes it nonzero. From a nonzero position there is a move back to zero: find a pile with the highest set bit of the total XOR, then change its size to its current size XOR the total. Repeat to take the last stone.', 'Nimm zwei Steine vom Dreierstapel. Übrig bleibt (1, 4, 5) mit bitweiser XOR-Summe null. Jeder Zug aus einer Nullstellung macht die Summe ungleich null. Bei einer Summe ungleich null findest du einen Stapel, der das höchste gesetzte Bit der XOR-Summe enthält. Seine neue Größe ist seine bisherige Größe XOR Gesamtsumme. So kommst du wieder zu null und kannst zuletzt den letzten Stein nehmen.'),
    },
  ),
}

export const allPuzzles = Object.values(puzzleCatalogue).flatMap((variants) => Object.values(variants))
