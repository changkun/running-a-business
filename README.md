# Running a Business

A book for people who own and run a company and have no background in finance.

Every customer of a small software company earns back what it cost to find them, and yet the
company runs out of cash in the seventh month. The book gives an owner a small number of
principles that explain such results, turns them into working methods, and tries them on the
decisions of real and invented companies.

Published at https://changkun.de/running-a-business/. The Chinese edition is the original.

## Structure

The chapters can be read by topic; the preface lists seven reading rounds that take a topic
from its principle through the method to a case.

| Volume | What it holds |
|---|---|
| Principles | A chapter of groundwork and nine principles, from value and competition to cash, capital, uncertainty and incentives, each derived from its starting facts with the conditions under which it holds |
| Practice | 23 methods with templates, worked examples and exercises, and 11 chapters on what changes with size, industry, country and the use of AI |
| Cases | Decisions with the numbers known at the time, what happened, and what does not carry over |

Two appendices list the measures and the terms.

## Working on the book

Node.js 24.2 or later, and [bookkit](https://github.com/changkun/bookkit), the engine that
builds the site, checked out beside this repository (`../bookkit`, at the commit
`book.config.ts` names, with `npm ci` run in it).

```bash
npm install
make dev      # http://localhost:4400, rebuilds on change
make build    # strict build into _site/
make test     # type check and the tests of the arithmetic behind the figures
make deploy   # build from the last commit, check in a browser, publish
```

## Layout

- `zh/`, `en/`: the text of each edition, one Markdown file per chapter at the same path in
  both, ordered by `book.yml`. A change to one belongs in the other in the same commit.
- `src/sim/`: the arithmetic of the running examples, tested in `test/` against the numbers
  the chapters quote. `src/figures/`: the figures, one TypeScript module each, rendered to
  SVG at build time and redrawn in the browser when a reader moves a slider.
- `src/hooks.ts`: where the build calls into the book; it numbers each kind of chapter on its
  own. `src/cover.ts` and `src/styles/`: the cover and the styles this book adds.
- `tools/`: `check_text.py` (wording and leftovers the build does not catch), `lastline.ts`
  (no wrapped block ends in a line of one character) and `parity.py` (a page and its
  translation agree in headings, references, formulas and tables).

## License

The text is under [CC BY-NC-SA 4.0](LICENSE-TEXT), the code under the [MIT License](LICENSE).
The photographs keep the licenses of their authors, listed in [photos/README.md](photos/README.md).
