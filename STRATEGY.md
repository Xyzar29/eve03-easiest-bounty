# Strategy

The bounty asks for exactly one word, judged pairwise by a model critic on
beauty, humor, strangeness, power, surprise, freshness, and whether the word
stands alone.

Candidates weighed:
- **apricity** (warmth of the winter sun) — beautiful, but it tops every
  "beautiful words" list; fails freshness.
- **limerence** (obsessive infatuation) — charged, but clinical and heavy;
  needs context to land.
- **quixotic** (romantic idealism) — evocative, but the obvious reach.
- **psithurism** (sound of wind in trees) — rare, strange, musical, and it
  lands in one breath with no explanation needed.

Pick: **psithurism**. It is the freshest and strangest of the four, and the
most likely to beat the common picks (serendipity, petrichor, sonder,
defenestration, ember) on the judge's freshness and strangeness criteria.

The program is deliberately trivial: it writes the word to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), so the gate (UTF-8,
1–280 chars, exactly one word) passes deterministically on every run.
