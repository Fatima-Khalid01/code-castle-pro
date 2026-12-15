# Code Castle

A 3D fantasy adventure that teaches programming. Fly across eight floating islands, find each hidden key, read a short lesson, then open the gate by reading real code. Beat the Guardian in the great hall to claim the treasure.

**Play:** open the live link (GitHub Pages, from the `docs/` folder). No account, no install, no blockchain, no backend.

## How a chamber works
1. **Find the key.** Follow the golden light on the island.
2. **Read the lesson.** One idea per chapter: variables, types, conditions, loops, functions, collections, objects, closures.
3. **Step 1: predict the output.** The numbers in each puzzle are different for every player (per-player seed), so answers cannot be copied.
4. **Step 2: write the missing code.** Fill the blank (`+=`, `append`, `self`, `->` ...).
5. **Boss: the Guardian.** Three fresh questions. A wrong answer costs a heart; lose all three and new questions appear.

Right answers burst into gold sparks and flare the torches. Wrong answers shake the screen and flash red. First-try answers build a streak that gives bonus gold.

## Three tracks
Go, Python and Java: the same eight islands, each with its own lessons, code and fill-in-the-blank tasks (24 lessons, 24 write tasks, plus the Guardian).

## AI mentor (optional, bring your own key)
Stuck? **Ask AI mentor** gives up to three short Socratic sentences. It points at the line to re-read and never states the answer.
- Paste your own free Gemini key (aistudio.google.com). It is stored only in your browser (`localStorage`) and sent only to Google.
- No key? A built-in hint works instead, so the game is fully playable offline.
- The key is never in this repository. Player text is passed inside `<player_message>` tags and treated as data, not instructions.

## Safety notes
- All text is written with `textContent`, never `innerHTML`, so typed code cannot inject HTML.
- Progress is saved in the browser only (`cc_*` keys). "Start again" clears it.
- Answers live in the page source, so this is a learning game, not a competitive leaderboard.

## Tech
Plain JavaScript and three.js (no build step). WebAudio sound made in code. Models: KayKit Medieval Hexagon Pack and Dungeon Remastered (CC0), see `docs/CREDITS.txt`.

## Run locally
```
cd docs
python3 -m http.server 8000
```
then open http://localhost:8000

## Known limits
- Desktop keyboard and mouse. No touch controls yet.
- Code is checked by rules, not run: write steps accept the standard answers only.
- Only Go, Python and Java so far; a CSS or JavaScript track would be a natural next step.
