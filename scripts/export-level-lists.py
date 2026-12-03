#!/usr/bin/env python3
"""Export the level word lists (A1, A2, B1) from the app data into src/data/levels/.

Usage:
  python3 scripts/export-level-lists.py /Users/amin/workplace/wortaso/wortaso/data/german_nouns_multilingual.json

Each level file lists nouns sorted by frequency rank with word, article, gender
(m/f/ne/pl), Persian and English meaning. B1 is cut to the 1,000 most frequent
nouns (4,000 rows on one URL is too long). meta.json holds the full counts.

The app data has some Swiss spellings ("Spass", "Fuss") and, for a few words,
both spellings as separate entries. SPELLING fixes them here, and duplicates
keep the better-ranked entry. Example sentences ("e") are not exported: they
haven't been reviewed yet.
"""
import json
import sys
from pathlib import Path

LEVELS = {"A1": None, "A2": None, "B1": 1000}  # level -> max rows on the page
OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "levels"

ARTICLE = {"m": "der", "f": "die", "ne": "das", "Unknown": "die"}
GENDER = {"m": "m", "f": "f", "ne": "ne", "Unknown": "pl"}  # Unknown = plural-only

# Swiss "ss" spellings in the app data (A1-B1) -> standard German spelling.
SPELLING = {
    "Spass": "Spaß", "Fuss": "Fuß", "Fussball": "Fußball", "Fussballer": "Fußballer",
    "Fussballspieler": "Fußballspieler", "Fussballfan": "Fußballfan",
    "Fussballverein": "Fußballverein", "Fussballplatz": "Fußballplatz",
    "Fussballstadion": "Fußballstadion", "Fussballmannschaft": "Fußballmannschaft",
    "Frauenfussball": "Frauenfußball", "Fussgänger": "Fußgänger", "Fussweg": "Fußweg",
    "Fussboden": "Fußboden", "Gruss": "Gruß", "Grusswort": "Grußwort",
    "Begrüssung": "Begrüßung", "Strassenverkehr": "Straßenverkehr",
    "Landstrasse": "Landstraße", "Landesstrasse": "Landesstraße",
    "Einbahnstrasse": "Einbahnstraße", "Ringstrasse": "Ringstraße",
    "Schnellstrasse": "Schnellstraße", "Strassenseite": "Straßenseite",
    "Strassenrand": "Straßenrand", "Strassenfest": "Straßenfest",
    "Strassenbeleuchtung": "Straßenbeleuchtung", "Anstoss": "Anstoß", "Stoss": "Stoß",
    "Schweiss": "Schweiß", "Schweisser": "Schweißer", "Eiweiss": "Eiweiß",
    "Weisswein": "Weißwein", "Weissbrot": "Weißbrot", "Weissbier": "Weißbier",
    "Spiess": "Spieß", "Gefäss": "Gefäß", "Gesäss": "Gesäß",
    "Elfmeterschiessen": "Elfmeterschießen", "Bogenschiessen": "Bogenschießen",
    "Blumenstrauss": "Blumenstrauß", "Grossvater": "Großvater",
    "Grossmutter": "Großmutter", "Grosseltern": "Großeltern",
    "Urgrossvater": "Urgroßvater", "Massstab": "Maßstab", "Süssigkeit": "Süßigkeit",
    "Sosse": "Soße", "Reissverschluss": "Reißverschluss", "Geldbusse": "Geldbuße",
    "Aussenbereich": "Außenbereich", "Aussenspiegel": "Außenspiegel",
    "Aussentemperatur": "Außentemperatur", "Dreissiger": "Dreißiger",
}

# Meanings missing in the app data (fix them there too).
FA_MISSING = {"Bürger": "شهروند"}


def main(src: str) -> None:
    nouns = json.load(open(src, encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    meta = {}
    for level, limit in LEVELS.items():
        best = {}
        for n in nouns:
            if n.get("c") != level:
                continue
            word = SPELLING.get(n["w"], n["w"])
            if word in best and best[word]["rank"] <= n["r"]:
                continue
            best[word] = {
                "word": word,
                "article": ARTICLE[n["g"]],
                "gender": GENDER[n["g"]],
                "fa": (n["t"].get("fa") or FA_MISSING.get(word, "")).strip(),
                "en": (n["t"].get("en") or "").strip(),
                "rank": n["r"],
            }
        words = sorted(best.values(), key=lambda w: w["rank"])
        missing = [w["word"] for w in words if not w["fa"] or not w["en"]]
        if missing:
            print(f"{level}: missing a meaning, left out: {', '.join(missing)}")
            words = [w for w in words if w["fa"] and w["en"]]
        meta[level.lower()] = {"total": len(words)}
        if limit:
            words = words[:limit]
        path = OUT / f"{level.lower()}.json"
        path.write_text(json.dumps(words, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"{level}: {len(words)} of {meta[level.lower()]['total']} nouns -> {path}")
    (OUT / "meta.json").write_text(json.dumps(meta, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
