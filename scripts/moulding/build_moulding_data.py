"""Build the Moulding module's JSON data from the moulding hand-off files.

Reads docs/moulding-handoff/moulding_handoff.xlsx and expected_state.csv
(read only) and writes src/src/data/moulding/*.json for the Express Ops app.
Nothing here talks to Eagle.

Run:  python3 -I scripts/moulding/build_moulding_data.py
Needs: openpyxl
"""
import csv
import json
import os
import re
import sys

import openpyxl

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC = os.path.join(ROOT, "docs", "moulding-handoff")
OUT = os.path.join(ROOT, "src", "src", "data", "moulding")

# Items the 12/13 3:41 pm live check fixed in Eagle (moulding_handoff.md, "Live check").
FIXED_ISSUES = {2, 5, 6, 7, 8, 9, 11, 13, 14, 15, 16, 18, 33, 34, 36}
FIX_NOTE = "Fixed in Eagle 12/13 afternoon (live check)."


def rows(ws, start=2):
    """Yield data rows (tuples) until the first fully blank row."""
    for r in ws.iter_rows(min_row=start, values_only=True):
        if all(v is None for v in r):
            return
        yield r


def num(v):
    """Return a number or None (sheets mix text like 'no sales' into numeric cols)."""
    return v if isinstance(v, (int, float)) else None


def split_map(text):
    """Parse "8': 145, 9': 54" into [{"length": 8, "pieces": 145}, ...]."""
    if not text:
        return []
    return [
        {"length": int(m.group(1)), "pieces": int(m.group(2))}
        for m in re.finditer(r"(\d+)'\s*:\s*(\d+)", text)
    ]


def build():
    wb = openpyxl.load_workbook(os.path.join(SRC, "moulding_handoff.xlsx"), data_only=True)

    lengths = {}
    for r in rows(wb["Random length"]):
        if r[0] == "ALL" or (r[1] or "").startswith("Total ") or r[3] is None:
            continue
        lengths.setdefault(r[0], []).append({
            "lengthFt": r[2], "sku": r[3], "description": r[1], "pieces": r[4], "lf": r[5],
            "countDate": r[6], "bin": r[7], "retailPc": num(r[8]), "costPc": num(r[9]),
            "crayon": r[10],
        })

    op = {}
    for r in rows(wb["Order points"]):
        op[r[0]] = {
            "unit": r[2], "abc": r[4], "pattern": r[5], "monthsSold": r[6],
            "sales12": num(r[7]), "avgMonthly": num(r[8]), "peakMonth": r[9], "peakQty": num(r[10]),
            "weeklyRate": num(r[11]), "leadWeeks": num(r[12]), "reviewWeeks": num(r[13]),
            "safety": num(r[14]), "orderPoint": num(r[15]), "max": num(r[16]),
            "currentEagleOp": num(r[17]), "opBefore": num(r[18]), "onHandAtCount": num(r[19]),
            "onHandNow": num(r[20]), "monthsOnHand": num(r[21]),
            "flags": [f.strip() for f in (r[22] or "").split(";") if f.strip()],
            "action": r[23], "splitMax": split_map(r[24]), "splitOp": split_map(r[25]),
            "splitBasis": r[26],
        }

    profiles = []
    for r in rows(wb["Profiles"]):
        if r[0] == "TOTAL":
            continue
        profiles.append({
            "sku": r[0], "description": r[1], "vendor": r[2], "bin": r[3], "countDate": r[4],
            "pieces": r[6], "lf": r[7], "retailFt": num(r[8]), "costFt": num(r[9]),
            "stockCost": num(r[10]), "sales12Lf": num(r[11]), "avgMonthlyLf": num(r[12]),
            "monthsOnHand": num(r[13]), "abc": r[14], "eagleQohBefore": r[15], "batch": r[16],
            "notes": r[17], "lengths": lengths.get(r[0], []), "orderPoint": op.get(r[0]),
        })

    regulars = []
    for r in rows(wb["Regular SKUs"]):
        regulars.append({
            "sku": r[0], "description": r[1], "unit": r[2], "count": r[3], "qohSet": r[4],
            "bin": r[5], "countDate": r[6], "eagleQoh0522": num(r[7]), "sales12": num(r[8]),
            "avgMonthly": num(r[9]), "batch": r[10], "note": r[11], "orderPoint": op.get(r[0]),
        })

    cycle = []
    for r in rows_all(wb["Cycle count"]):
        if r[1] is None or r[5] is None:
            continue
        cycle.append({
            "bin": r[0], "frequency": r[1], "profile": r[2], "description": r[3],
            "lengthFt": r[4], "sku": r[5], "crayon": r[6], "expected": r[7],
        })

    yard = []
    for r in rows(wb["Yard placement"]):
        yard.append({
            "sku": r[0], "description": r[1], "abc": r[2], "avgMonthlyLf": num(r[3]),
            "bin": r[4], "bay": num(r[5]), "row": r[6], "slot": r[7], "reach": num(r[8]),
            "targetZone": r[9], "move": r[10], "swapWith": r[11], "maxLf": num(r[12]),
            "sticksAtMax": num(r[13]), "longestFt": num(r[14]), "section": r[15],
            "bundleFace": num(r[16]), "note": r[17],
        })

    # Owner 12/13: L16P stays as is until he speaks with the office.
    holds = {1: "ON HOLD: owner to speak with the office 12/14 first. Do not credit or receive anything until then."}
    issues, upgrades = [], []
    for r in rows_all(wb["Issues & upgrades"]):
        if isinstance(r[0], int):
            issues.append({
                "id": r[0], "priority": r[1], "area": r[2], "skus": r[3], "finding": r[4],
                "action": r[5], "status": "fixed" if r[0] in FIXED_ISSUES else "open",
                "statusNote": FIX_NOTE if r[0] in FIXED_ISSUES else None,
            })
            if r[0] in holds:
                issues[-1]["action"] = holds[r[0]]
                issues[-1]["statusNote"] = "On hold until the owner talks to the office (12/14)."
        elif isinstance(r[0], str) and re.fullmatch(r"U\d+", r[0]):
            upgrades.append({"id": r[0], "priority": r[1], "area": r[2], "idea": r[4], "owner": r[5]})

    check = []
    for r in rows(wb["Eagle export check"]):
        check.append({
            "sku": r[0], "kind": r[1], "batch": r[2], "expected": num(r[3]), "eagleQoh": num(r[4]),
            "soldSince": num(r[5]), "receivedAfter": r[6], "reconciles": r[7], "expectedBin": r[8],
            "eagleBin": r[9], "expectedLastPhys": r[10], "eagleLastPhys": r[11], "status": r[12],
        })

    with open(os.path.join(SRC, "expected_state.csv"), newline="") as f:
        expected = [
            {**row, "expected_qoh": float(row["expected_qoh"]) if row["expected_qoh"] else None}
            for row in csv.DictReader(f)
        ]

    write("profiles.json", profiles)
    write("regulars.json", regulars)
    write("cycle-count.json", cycle)
    write("yard.json", yard)
    write("issues.json", {"issues": issues, "upgrades": upgrades})
    write("eagle-check.json", check)
    write("expected-state.json", expected)
    print(f"{len(profiles)} profiles, {sum(len(p['lengths']) for p in profiles)} length SKUs, "
          f"{len(regulars)} regulars, {len(cycle)} cycle rows, {len(yard)} yard rows, "
          f"{len(issues)} issues, {len(upgrades)} upgrades, {len(expected)} expected rows")


def rows_all(ws):
    """Yield every non-blank row from row 2 (sheets with blank separator rows)."""
    for r in ws.iter_rows(min_row=2, values_only=True):
        if not all(v is None for v in r):
            yield r


def write(name, data):
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, name), "w") as f:
        json.dump(data, f, indent=1)
        f.write("\n")


if __name__ == "__main__":
    sys.exit(build())
