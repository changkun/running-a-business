#!/usr/bin/env python3
"""Compare a page with its translation: python3 -I tools/parity.py [path…]

A path is relative to zh/ and en/ (stagnation/04-limits.md); without one, every page of en/ is
compared. Headings and their ids, references, citations, formulas, figures, marks, list items
and table rows must agree, and the English page may hold no Chinese characters or full-width
punctuation."""
import re, sys, glob, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MARKS = {"定理": "theorem", "模型": "model", "史实": "record", "判断": "judgment"}
FORMULA = re.compile(r"\$\$[\s\S]+?\$\$|(?<!\\)\$[^$\n]+?\$")

def facts(text, lang):
    body = text.split("---\n", 2)[2] if text.startswith("---\n") else text
    plain = re.sub(r"```\{figure\}[\s\S]*?```", "", body)
    out = {}
    out["headings"] = [(len(m[1]), m[2]) for m in re.finditer(r"(?m)^(#+) .*?(?:\{([^}]*)\})?\s*$", body)]
    out["references"] = sorted(re.findall(r"@((?:sec|fig|tbl|eq|thm|def)-[\w-]+)", body))
    out["citations"] = sorted(k for g in re.findall(r"\[(@[^\]]+)\]", body) for k in re.findall(r"@([\w:-]+)", g))
    out["formulas"] = sorted(re.sub(r"\\text\{[^}]*\}|\s", "", f) for f in FORMULA.findall(plain))
    out["figures"] = re.findall(r"//\| (?:figure|label): (\S+)", body)
    names = MARKS if lang == "zh" else {v: v for v in MARKS.values()}
    open_, close = ("〔", "〕") if lang == "zh" else (r"\[", r"\]")
    out["marks"] = [names[m] for m in re.findall(f"{open_}({'|'.join(names)}){close}", body)]
    out["paragraphs"] = len([p for p in re.split(r"\n\s*\n", plain) if p.strip()])
    out["list items"] = len(re.findall(r"(?m)^\s*(?:[-*]|\d+\.) ", plain))
    out["table rows"] = len(re.findall(r"(?m)^\|", plain))
    out["callouts"] = re.findall(r"(?m)^:{3,}\s*\{\.([\w-]+)", body)
    out["numbers"] = sorted(re.findall(r"\d[\d,.]*\d|\d", re.sub(r"\]\([^)]*\)|[{][^}]*[}]", "", FORMULA.sub("", plain))))
    return out

def main():
    paths = sys.argv[1:] or sorted(os.path.relpath(f, ROOT + "/en") for f in glob.glob(ROOT + "/en/**/*.md", recursive=True))
    bad = 0
    for p in paths:
        zh, en = (open(f"{ROOT}/{l}/{p}", encoding="utf-8").read() for l in ("zh", "en"))
        a, b = facts(zh, "zh"), facts(en, "en")
        for k in a:
            if a[k] == b[k]: continue
            soft = k == "numbers"
            if isinstance(a[k], list):
                x, y = list(a[k]), list(b[k])
                for v in list(x):
                    if v in y: x.remove(v); y.remove(v)
                if not x and not y: print(f"{p}: {k} in another order"); bad += 1; continue
                print(f"{p}: {k}{' (look, may be right)' if soft else ''}: only zh {x[:12]}, only en {y[:12]}")
            else: print(f"{p}: {k}: zh {a[k]}, en {b[k]}")
            bad += not soft
        for i, line in enumerate(en.split("\n"), 1):
            if re.search(r"[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]", line): print(f"{p}:{i}: Chinese characters: {line.strip()[:80]}"); bad += 1
            if "—" in line: print(f"{p}:{i}: em dash: {line.strip()[:80]}"); bad += 1
            if re.search(r"(?<!=)\"(?![^{]*\})", line) and not line.startswith(("//|", ":::", "<", "```", "synopsis:")) and "`" not in line: print(f"{p}:{i}: straight quotation mark: {line.strip()[:80]}"); bad += 1
    print("ok" if not bad else f"{bad} problem(s)")
    sys.exit(bool(bad))

main()
