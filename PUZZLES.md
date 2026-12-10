# Puzzle catalogue

The ten chapters each have one Easy, one Medium, and one Hard riddle. Completing or skipping any one level unlocks its chapter. The other levels remain available to play. The following catalogue contains spoilers.

| Chapter | Easy | Medium | Hard |
| --- | --- | --- | --- |
| The Beginning | The Wrong Labels · 1 | The Bridge · 17 minutes | The Twelve Balls · use up to three weighings to identify the odd ball and deviation |
| Team Player | The Tournament · 28 | The Penalty Throws · 89.6% | The Locker Room · 10 square-numbered lockers |
| The Economist | The Investment · 4% | The Three Doors · switching wins with probability 2/3 | The Beauty Contest · the recursive continuous upper bound tends to 0 |
| A Curious Mind | The Next Number · 65 | The Mutilated Chessboard · impossible | An Unusual Sequence · 312211 |
| Exploring Nature | The Bacterial Culture · 59 minutes | The Burning Ropes · light A at both ends, then light B’s second end when A is done | The Fragile Samples · 14 drops |
| Learning to Code | The Algorithm · 31 | The Broken Version · 10 tests | The Circular Puzzle · impossible due to parity |
| Decoding Life | The DNA Sequence · 1,024 | The Genetic Signature · about 50.7% | The Mutated DNA Sample · 10 parallel groups indexed by binary bit |
| From Theory to Practice | The Broken Sensor · median | The False Alarm · about 16.67% | The 25 Machines · 7 comparisons with groups, winners, and remaining candidates |
| Inside the Brain | The Artificial Neuron · (1, 1, 0) | The Neural Equilibrium · 6 | The XOR Network · one neuron cannot do it, OR and NAND feeding AND is one valid network |
| The Next Move | The Chessboard and the Rice · 512 | The Eight Queens · any one of the 92 valid arrangements | The Game of Nim · open by taking two from the pile of three |

## Implementation

- [Definitions](src/puzzles/definitions.ts) contains bilingual titles, prompts, hints, explanations, estimated minutes, and response configuration.
- [Types](src/puzzles/types.ts) describes the shared data model. [Validation](src/puzzles/logic.ts) contains locale-independent numeric parsing and the core mathematical checks and simulations.
- [PuzzlePlay](src/components/PuzzlePlay.tsx) selects a renderer based on the configured answer type. Shared answer controls and [interactive boards](src/components/InteractivePuzzles.tsx) keep language out of the game state.
- The pooling example is a mathematical one-bit test model. The race illustration shows all seven comparisons. Both are revealed with their explanations.
- Puzzle IDs use the chapter ID and difficulty. Keep them stable when editing copy or reordering chapters.

[Prototype puzzle archive](docs/prototype-puzzles.md) preserves the earlier concepts, including The Trail Ledger, The Common Fund, and The Space Between.
