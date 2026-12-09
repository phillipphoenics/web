# The Puzzle of My Life

## Journey and visual language

Phillip Spancken's story begins with curiosity, moves through the choice to leave economics for the natural sciences, then follows the tools that connect his research and professional work. Each chapter opens with a short personal note and a problem that asks the visitor to practice a related kind of thinking. Solving or revealing the solution opens a biographical note and adds a fragment to the field notebook.

The site uses the visual language of a field expedition. A dark mountain pass introduces the journey. An olive topographic map carries a continuous route between stations, with a bright marker for the next stop, checkmarks for completed stops, and outlined markers for future stops. Stone-colored headings, precise map labels, and restrained motion carry that identity into the puzzles and notebook. On phones the same route winds vertically and the station names remain legible without horizontal scrolling.

The entry page offers the adventure and an immediately accessible CV. The journey map lists ten stations and shows progress and collected fragments. Within a station, the introduction, playing area, hints, and field note follow in reading order. Three hints appear one at a time. A visitor can reveal the explanation and continue at any point. The CV is always available from the header and contains the academic and professional information supplied in the briefing.

The first release implements stations 1–3. The other seven appear as roadmap stations with a public chapter description. They become playable only as their mechanics are implemented. The full route is designed for roughly 55 minutes of puzzle play plus reading and transitions. The estimates below are design targets to validate in playtesting.

## Station 1 · The Beginning

**Narrative** · Curiosity and the pleasure of figuring out how things fit together.

### A. The Trail Ledger · 3–4 min · introductory · selected

Place a Compass, Prism, Key, Lantern, and Shell in five spaces. The Compass is before the Key. Exactly two objects lie between the Compass and Lantern. The Key is immediately before the Lantern. The Shell is immediately after the Lantern.

**Reasoning and solution** · The Key and Shell sandwich the Lantern. The Compass is before the Key, so the Lantern is three slots after the Compass. The Lantern needs room to its right, making slot four its only possible position. The order is Compass, Prism, Key, Lantern, Shell.

**Hints** · (1) Treat items that must touch as a group. (2) Key, Lantern, Shell occupy three consecutive slots. (3) The Lantern must be three slots after the Compass and leave an open slot after it.

### B. The Three Labels · 3 min · introductory

Three sealed drawers are labeled A, B, and C. One holds a map. Their labels read “The map is in B,” “The map is not in C,” and “The map is not in B,” respectively. Exactly two labels are true. Select every drawer still possible, then open a further note reading “The first label is false” and select the remaining drawer.

**Reasoning and solution** · A and C's labels are opposites, so B's label must be true. The map can be in A or B. The extra note rules out B, leaving A.

**Hints** · (1) Compare A and C. (2) Exactly one of those two statements can be true. (3) B's label rules out C and the second note rules out B.

**Evaluation** · The ledger gives immediate spatial feedback and a unique solution with few rules. The labels alternative gives the visitor a reason to consider partial information, but offers less room to experiment.

## Station 2 · Economics

**Narrative** · Economics was Phillip's first academic field.

### A. The Common Fund · 5–6 min · moderate · selected

With 10 budget units and 9 staff units, fund indivisible projects for maximum total impact. Projects are listed as budget, staff, impact. A Repair (4,2,10), B Housing (3,4,11), C Clinics (2,3,8), D Transit (5,1,10), E Training (1,5,9), F Water (4,3,12), G Parks (2,2,7). Each can be funded once. The UI shows the three running totals.

**Reasoning and solution** · Split the search into including and excluding Water. With Water, Transit and Training fit exactly and produce 31 impact. The next best combinations with Water give 30. Without Water the highest impact is 29, from Housing + Clinics + Transit, Repair + Transit + Training, or Repair + Housing + Clinics. Exhaustive enumeration of the 128 subsets gives exactly one optimum, D + E + F.

**Hints** · (1) Check both scarce resources. (2) Try reserving Water, leaving 6 budget and 6 staff. (3) Look for a pair that uses both remaining resources exactly.

### B. The Barter Loop · 5 min · moderate

Three teams each hold one unit and can exchange only in a closed cycle. Each team ends the exchange with exactly one item. Current items are red, blue, green. Team A values them at 2, 5, 1, Team B at 2, 2, 6, and Team C at 7, 1, 3. Draw exchanges that strictly improve everyone's payoff.

**Reasoning and solution** · A must receive blue, B must receive green, and C must receive red. The closed cycle transfers red A → C, green C → B, blue B → A.

**Hints** · (1) Compare every team's options to its starting payoff. (2) Every team has exactly one strictly preferred item. (3) Red goes to C and blue to A, leaving green for B.

**Evaluation** · The fund rewards trading off two constraints and has plausible near-optima. The cycle is a good simpler variant, with the insight that pairwise trades can fail even when a group exchange works.

## Station 3 · Discovering Mathematics

**Narrative** · Mathematical puzzles helped spark Phillip's move toward scientific subjects.

### A. The Space Between · 4–5 min · moderate · selected

Extend 4, 9, 18, 35, 68 by three terms. The author of the sequence forms each new jump by doubling the previous jump and applying the same whole-number correction each time. Enter the next three entries of the original sequence.

**Reasoning and solution** · The jumps are 5, 9, 17, 33. Every jump doubles and subtracts one. The next jumps are 65, 129, 257, so the next entries are 133, 262, 519. The stated family of rules fixes the continuation.

**Hints** · (1) Write down how far apart the known terms are. (2) Compare twice the first jump with the second jump. (3) Apply the rule to 33 to get 65, then add it to 68.

### B. Two Broken Rulers · 5 min · moderate

Mark a length of exactly 3 on a line using only reusable 7-unit forward steps and 5-unit backward steps, in at most eight moves. The line extends in both directions. A route may reorder the steps.

**Reasoning and solution** · Modulo 5, the count of forward steps must satisfy 2a ≡ 3, giving a = 4 modulo 5. The smallest nonnegative count is four; five backward steps would yield 3 only if 28 − 25 = 3, so nine moves are required. The opening eight-move budget is the challenge to disprove. Once the visitor marks “Impossible,” unlock a ninth move and construct a route.

**Hints** · (1) Backward steps never change the remainder on division by five. (2) Try the forward totals 0, 7, 14, 21, 28. (3) Four forward and five backward steps land at 3.

**Evaluation** · The sequence introduces a second layer and avoids the ambiguity of an arbitrary sequence. The ruler alternative offers a proof of impossibility paired with a satisfying construction.

## Station 4 · Physics and Biology

**Narrative** · Phillip's interests shifted from economics toward physics and biology. The stations model physical or biological behavior with simple, explorable rules.

### A. The Warm Chamber · 5–6 min · moderate · proposed

Set heat input h from 1 to 12 and a retained fraction r from ¼, ½, ¾. A chamber starts at zero and obeys x(next) = r × x + h. Choose an equilibrium of exactly 12 and reach exactly 9 after two steps. The simulator plots the first eight steps and the equilibrium.

**Reasoning and solution** · At equilibrium h = 12(1 − r). After two steps the value is 12(1 − r²), so r² = ¼. Choose r = ½ and h = 6.

**Hints** · (1) The two target markers describe different parts of the curve. (2) At a steady value, the heater replaces precisely what is lost each step. (3) At r = ½ and a steady value of 12, the chamber loses six each step.

### B. Two Reservoirs · 5 min · moderate

Split 12 units between A and B. In each tick, A sends half its contents to B and B sends a quarter of its contents to A, simultaneously. Find the stable split and predict the result of one tick from A = 12 and B = 0.

**Reasoning and solution** · Equal exchanges require A/2 = B/4, so the stable split is 4 and 8. The first tick from 12 and 0 produces 6 and 6.

**Hints** · (1) Total quantity stays constant. (2) Equal flow in both directions holds the split steady. (3) B needs twice the quantity in A.

**Evaluation** · The chamber gives two observable targets and introduces the distinction between transient and steady-state behavior. The reservoirs give a gentler visual explanation of equilibrium.

## Station 5 · Discovering Programming

**Narrative** · Programming is a tool for problem-solving and a personal interest.

### A. Three Commands, One Path · 5 min · moderate

Move on a four-column, three-row grid. Start at (1,1) and reach (4,3). The six open squares are (1,1), (2,1), (3,1), (3,2), (3,3), (4,3). A direction command moves one square. The toolbar also includes Right Twice and Down Twice as single commands. Enter the fewest commands that safely take the robot to the destination.

**Reasoning and solution** · The open cells force right, right, down, down, right. Use Right Twice, Down Twice, then Right. At least three commands are necessary to cover five steps, and the changing directions fix their order.

**Hints** · (1) Trace the open route square by square. (2) Identify consecutive movements in the same direction. (3) Use Right Twice and Down Twice before the last move.

### B. The Robot's Refrain · 6 min · moderate · proposed

On a 5 × 5 grid, the open path runs from (1,1) to (2,1), (2,2), (3,2), (3,3), (4,3), (4,4), (5,4), (5,5). Compose a program using at most three blocks. A loop block costs one, every step inside it costs one, and the loop repeats the entire body four times.

**Reasoning and solution** · Trace the stairs and look for the repeated two-step group. Use a four-repeat loop with Right and Down in that order. All other squares are blocked.

**Hints** · (1) Look for a group of moves that appears multiple times. (2) The route alternates horizontal and vertical steps. (3) Place Right and Down inside the repeat block.

**Evaluation** · Prototype B first for the remaining build. Its loop actually compresses the route and teaches reuse. A is better as an optional tutorial for tracing and macros.

## Station 6 · Applied Bioinformatics

**Narrative** · Phillip holds a master's degree in Applied Bioinformatics. The puzzles use invented classroom strings.

### A. One Missing Tile · 5 min · moderate · proposed

Align ACGTAGTC with ACGAGTT by inserting exactly one gap in the shorter string. A gap carries no score in this comparison. Minimize paired letter mismatches. Let visitors slide the gap and compare column matches.

**Reasoning and solution** · Insert the gap in column four to align ACG–AGTT against ACGTAGTC. The final C/T pair is the only mismatch. The eight possible mismatch counts are 4, 3, 2, 1, 2, 3, 4, 3.

**Hints** · (1) Compare the start and end separately. (2) The first three letters already align. (3) Try keeping ACG aligned and placing the gap under the following T.

### B. The Approximate Motif · 4–5 min · moderate

Find every length-four window of ATACGTAGCGTCGTT that differs from ACGT in at most one position. Use a sliding four-column marker, compare position by position, and retain every match.

**Reasoning and solution** · The windows starting at positions 3, 8, and 11 are ACGT, GCGT, and TCGT. The others have two or more mismatches.

**Hints** · (1) Compare letters by position, including repeated letters. (2) Begin where you see CG in the two middle positions. (3) There are three matches, and two have a different first letter.

**Evaluation** · Alignment makes the effect of one positional offset visible. The motif variant introduces approximate matching and is suitable as the gentler second option.

## Station 7 · Industrial Data Science

**Narrative** · At SCHOTT, Phillip worked as a student employee in Data Analytics on a machine-learning project involving predictive maintenance for industrial waterjet cutting systems. The numbers here are fictional.

### A. Pressure Under Load · 6–7 min · moderate · proposed

Plot load against pressure for four reference cuts (1,4), (2,7), (3,10), (4,13) and four recent cuts (2,7), (5,16), (4,10), (7,22). Select the anomalous recent cut and mark its pressure deviation from the baseline.

**Reasoning and solution** · Pressure rises by three for each load unit from an intercept of one. At load four, expect 13, so the recent cut at (4,10) is three below baseline. The highest absolute pressure fits the pattern.

**Hints** · (1) Compare cuts at similar loads. (2) The baseline increases by the same amount at every step. (3) At load four, use the reference cut directly.

### B. The Late Signal · 5–6 min · moderate

A fictional bench reports events at integer time slots 1–10. Pressure flags are at 2, 4, 7, with vibration flags at 3, 5, 8, 10. For each tested lag from zero to three, pair every pressure flag with the vibration flag exactly that many slots later. Choose the lag giving the most pairs and mark the extra vibration flag.

**Reasoning and solution** · Lag one gives three pairs: 2 → 3, 4 → 5, and 7 → 8. Lag three gives two pairs and lags zero and two give none. The flag at 10 remains unmatched under the best lag.

**Hints** · (1) Line up the events in rows. (2) Shift the entire pressure row as one unit. (3) Moving 2 under 3 also lines up 4 under 5.

**Evaluation** · Both games teach a data interpretation step with a visual counterexample. Pressure is the more direct link to modeling a system under changing operating conditions.

## Station 8 · Computational Neuroscience

**Narrative** · Both theses were in Computational Neuroscience. The master's thesis modeled associative learning in Drosophila melanogaster with a rate-based recurrent neural network, backpropagation through time, and spike-timing-dependent plasticity. The puzzle uses a small abstract teaching model independent of the thesis model.

### A. Two Signals and a Brake · 6–7 min · challenging · proposed

Two binary excitatory inputs A and B have equal integer weights in 0–3. A binary brake has weight in −3–0. Fire when the sum is at least three. Neither input alone should fire. Together they should fire unless the brake is on. Pick the smallest total absolute weight that passes the complete set of input cases.

**Reasoning and solution** · Equal weights of one supply only two together. Three would fire on a single input. Each must weigh two. They supply four, so braking by one still leaves three. The minimum valid brake is −2, giving weights (2, 2, −2).

**Hints** · (1) Try each excitatory input alone first. (2) Each input has to be worth less than three, while the pair is worth at least three. (3) Find the smallest correction that brings four below three.

### B. A Memory of Three Beats · 5–6 min · moderate

Use a one-unit recurrence starting at zero. Choose retention r from {0, ½, 1} and pulse strength p from {2, 4, 6}. At every tick, r times the previous state carries over. On tick one only, add p. Match target values six, three, and one and a half on ticks one, two, and three.

**Reasoning and solution** · The first value gives p = 6. The second gives r = ½, and the third confirms it.

**Hints** · (1) The pulse affects the first tick. (2) Compare the second target to the first. (3) Half the state remains on every subsequent tick.

**Evaluation** · A combines excitation, inhibition, symmetry, and optimization. B offers an easier route into recurrent dynamics and emphasizes how prior activity can affect the present.

## Station 9 · Beyond Science

**Narrative** · Phillip enjoys handball, chess, programming, and puzzles.

### A. The Knight's Detour · 5 min · moderate · proposed

A knight starts at a1 on a 5 × 5 board and must reach e5 in the fewest moves. Squares b3, c3, and d4 are closed. The knight may jump over closed squares. Accept every optimal route.

**Reasoning and solution** · The only first move is c2. An even number of moves is required because a1 and e5 have the same square color and the knight alternates colors. Two moves fail because c2 cannot reach e5 directly. Four work, for example a1 → c2 → e3 → c4 → e5.

**Hints** · (1) The knight's first move is forced. (2) Track how the square color changes. (3) From c2, try getting to the e-file before turning back toward e5.

### B. The Empty Wing · 5–6 min · moderate

Find a pass to the wing W in exactly three moves from S. Directed passes are S → A or B, A → C or D, B → C or E, then C, D, or E → W. The defender closes A at move one and C at move two. D has an unobstructed shot but E is the only receiver who can pass to W when the ball arrives from B. Each move consumes one tick.

**Reasoning and solution** · The first closure forces B. At the second move, C is closed, leaving E. Only S → B → E → W succeeds.

**Hints** · (1) Read defender positions for the moment the ball will arrive. (2) The first pass has to go to B. (3) Wait is unavailable, so take the open receiver E on the second pass.

**Evaluation** · The chess puzzle rewards combining a shortest-path search with a short proof. The pass puzzle supplies a more accessible timing and path example.

## Station 10 · The Next Chapter

**Narrative** · The final chapter presents Phillip's interests in computational neuroscience, dynamical systems, machine learning, and computational modeling of biological processes. Contact details and future plans use the editable profile once supplied.

### A. The Notebook Cipher · 6–7 min · challenging · proposed

Each of the nine earned fragments has a word, a count of raised dots, and a notch beneath one letter. The final notebook supplies nine empty slots marked with increasing dot counts and a worked example with a separate sample fragment. Place the earned fragments in the slots, read the marked letters, and submit the recovered word. Chapter order is independent of slot order. Fragments display the dot count and selected letter in accessible text after explicit inspection.

| Station | Word | Dot count | Letter position |
| --- | --- | ---: | ---: |
| 1 | PRISM | 4 | 3 |
| 2 | SCARCITY | 1 | 2 |
| 3 | SERIES | 7 | 4 |
| 4 | ENERGY | 9 | 6 |
| 5 | ROUTE | 2 | 3 |
| 6 | SEQUENCE | 6 | 1 |
| 7 | PRESSURE | 3 | 2 |
| 8 | PLASTICITY | 8 | 5 |
| 9 | COURT | 5 | 2 |

**Reasoning and solution** · Dots order the fragments as 2, 5, 7, 1, 9, 6, 3, 8, 4. The notch selects a letter in each word. The answer is CURIOSITY. Award completion for a correct layout and word or via solution reveal. The completion screen summarizes played and revealed chapters and gives access to the profile.

**Hints** · (1) Compare the dotted marks on the fragments with the empty notebook slots. (2) Every word has one marked position. (3) Begin with SCARCITY and ROUTE, taking C and U.

### B. The Matching Trail · 6–7 min · challenging

Use the same fragment words and notches, replacing the dot counts with connector pairs. In intended order the pairs are gate → sun, sun → reed, reed → hill, hill → coil, coil → pool, pool → leaf, leaf → star, star → eye, eye → horizon. The notebook marks gate as the entrance and horizon as the exit. Each connector can be identified by icon and label.

**Reasoning and solution** · Chain the fragments by adjacent connectors. Each interior connector has exactly one incoming and one outgoing connection, fixing the order. The letter extraction is the same as for A.

**Hints** · (1) Look at the symbols on the edges. (2) Match the right edge of a fragment to the left edge of the next. (3) The first fragment leaves the gate and ends at the sun.

**Evaluation** · A establishes a visual clue from the first station without demanding that visitors memorize it. B supplies a more mechanical reconstruction step if the dot order proves too immediate. Both have a fixed layout and a checkable answer. The final chapter should accept revealed fragments as part of the collection so everyone can finish.

## Implementation and extension

The vertical slice uses React, TypeScript, and Vite. Its hash routes support direct links on static hosts and browser history without server redirects. A stable chapter catalogue provides IDs, titles, narratives, map symbols, and fragments. The authored profile supplies CV entries and chapter notes. The puzzle definitions supply copy and data while pure mechanics own validation. A shared station screen provides instructions, hint progression, reveal, completion, the field note, and the transition to the next chapter. Its initial mechanics are ordered placement, constrained multi-selection, and sequence entry.

Persist completion method and hint usage under a versioned localStorage key by chapter ID. Derive availability and fragments from the catalogue and stored achievements. Keep past chapters replayable, and allow local play when storage is disabled. Use native buttons and inputs, named controls, reduced-motion styles, focus management for route changes, and a route list that works without the decorative map drawing. Add future mechanics as typed definitions and views in the same station shell.
