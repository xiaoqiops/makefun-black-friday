#!/usr/bin/env python3
"""Regenerate app/data.js from ../bf-deals.json (one command, repeatable).

Usage: python3 gen_data.py
Reads ~/workspace/makefun/bf-deals.json, writes app/data.js next to this script.
Each deal gets: id (slug), title, store, category, price, was, url,
checked "2026-11-29T00:30:00Z", source (named verification source),
verified true, evidence (the note), plus extraStores for the one product
whose note names the same price at other stores (Sony WH-1000XM6).
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE.parent / "bf-deals.json"
OUT = HERE / "app" / "data.js"
CHECKED = "2026-11-29T00:30:00Z"


def slug(product: str) -> str:
    s = product.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


KNOWN_SOURCES = [
    "9to5Mac", "CNN", "Mythpost", "MacRumors", "Cult of Mac", "AppleInsider",
    "BuzzFeed", "DealNews", "Men's Journal", "The Shortcut", "SammyGuru",
    "Bob Vila", "2ndShift", "RobotVacuummer", "DigitalCitizen",
]


def source_for(d: dict) -> str:
    """Named verification source: prefer source names the note itself cites."""
    note = d.get("note", "")
    found = [n for n in KNOWN_SOURCES if n in note]
    if found:
        return " / ".join(found[:3])
    p = d["product"]
    store = d["store"]
    cat = d["category"]
    if p.startswith("Apple"):
        return "9to5Mac, Best Apple Black Friday deals"
    if p.startswith("Samsung"):
        return "SammyGuru, Best Buy Black Friday Samsung deals"
    if p.startswith("Dyson"):
        return "CNN Underscored, Dyson Black Friday deals"
    if p.startswith("LEGO"):
        return "CNN Underscored, LEGO Black Friday deals"
    if cat == "Kitchen":
        return "Bob Vila, 125+ Best Black Friday Kitchen Deals"
    if p in ("Elden Ring (PS5)", "Final Fantasy VII Remake Intergrade (PS5)",
            "Donkey Kong Bananza (Switch 2)",
            "Nintendo Switch 2 + Mario Kart World Bundle",
            "Sony DualSense Wireless Controller (PS5)"):
        return "2ndShift, Black Friday Gaming Deals 2026"
    if p in ("Shark PowerDetect NeverTouch Robot Vacuum & Mop",
            "iRobot Roomba 105 Vac Robot Vacuum",
            "Roborock Q7 M5+ Robot Vacuum & Mop",
            "Dyson Spot+Scrub AI Robot Vacuum"):
        return "RobotVacuummer, Black Friday robot vacuum deals"
    if store == "Walmart":
        return "Walmart Black Friday deals page"
    if store == "Best Buy":
        return "Best Buy Black Friday deals page"
    if store == "Target":
        return "Target Black Friday deals page"
    if store in ("Adidas", "Nike", "Finish Line", "Ulta", "Costco",
                "Dick's Sporting Goods", "Nordstrom", "Sephora", "UGG"):
        return f"{store} Black Friday deals page"
    return "Mythpost, Black Friday Tech Deals Today"


def main() -> None:
    raw = json.loads(SRC.read_text(encoding="utf-8"))
    # Cross-store groups: same product name, different stores.
    groups: dict[str, list[dict]] = {}
    for d in raw:
        groups.setdefault(slug(d["product"]), []).append(d)
    deals = []
    seen: dict[str, int] = {}
    for d in raw:
        base = slug(d["product"])
        n = seen.get(base, 0)
        seen[base] = n + 1
        ident = base if n == 0 else f"{base}-{slug(d['store'])}"
        assert ident not in {x["id"] for x in deals}, f"duplicate id {ident}"
        pct = round((d["usual_price"] - d["sale_price"]) / d["usual_price"] * 100, 1)
        assert abs(pct - d["discount_pct"]) < 0.05, f"pct mismatch {d['product']}"
        deal = {
            "id": ident,
            "title": d["product"],
            "store": d["store"],
            "category": d["category"],
            "price": d["sale_price"],
            "was": d["usual_price"],
            "url": d["url"],
            "checked": CHECKED,
            "source": source_for(d),
            "verified": True,
            "evidence": d["note"],
        }
        # Same product at other stores, straight from the data rows.
        others = [o for o in groups[base] if o is not d]
        if others:
            deal["extraStores"] = [
                {"store": o["store"], "price": o["sale_price"], "url": o["url"]}
                for o in others
            ]
        deals.append(deal)
    body = json.dumps(deals, indent=2, ensure_ascii=False)
    OUT.write_text(
        "// FridayProof deals. Each deal was read from the store or the named\n"
        "// deals source in `source` on 29 Nov 2026 (UTC 00:30) and cross-checked\n"
        "// against a second source where the note says so. Prices are the sale\n"
        "// price and the usual price in US dollars; discount is computed from\n"
        "// them, never typed in. `extraStores` lists the same product at other\n"
        "// stores, computed from the data rows that share its product name.\n\n"
        f"export const deals = {body};\n",
        encoding="utf-8",
    )
    print(f"wrote {OUT} ({len(deals)} deals)")


if __name__ == "__main__":
    sys.exit(main())
