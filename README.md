# Find Your Hat — Interactive CLI Maze Game

```text
*░░O░░░░
░O░░░░O░
░░░░O░░░
O░░░░░░░
░░░O░░^░
░░░░░░O░
░O░░░░░░
░░░░O░░░
จะเดินไปทางไหน? (w/a/s/d):
```

Tech Stack: JavaScript (ES6 classes), Node.js, prompt-sync

A terminal game where you move through a random field to find your lost hat (`^`) without falling into a hole (`O`) or walking off the edge of the map. It was built for the JavaScript Module Assessment at Generation Thailand's Junior Software Developer Bootcamp (JSD13).

## Feature

- A new random 8×8 field every game, with about 20% of the squares as holes.
- The hat and the player's start position are placed at random on empty squares.
- Move with `w` (up), `a` (left), `s` (down) and `d` (right).
- The game ends when you find the hat (win), fall into a hole (lose) or walk out of the field.
- Wrong keys show a helpful message instead of crashing the game.

## Implementation Details

- All game logic lives in one `Field` class: `generateField()`, `randomEmptyPosition()`, `print()`, `checkAndMove()` and the four move methods.
- `checkAndMove()` checks the boundary, holes and the hat before it updates the player's position.
- The field is redrawn after every move, and the player is drawn as `*` at the current position.

## How to Run

```bash
git clone https://github.com/bird-sitthan/jsd13-week08-js-module-assessment.git
cd jsd13-week08-js-module-assessment
npm install
node main.js
```

## Legend

| Symbol | Meaning |
| --- | --- |
| `*` | You |
| `^` | Hat (goal) |
| `O` | Hole |
| `░` | Field |
