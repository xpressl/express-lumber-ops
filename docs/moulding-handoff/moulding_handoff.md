# Moulding hand-off - Express Lumber

Built 12/13/2026 by `docs/handoff/build_handoff.py` from the count records in this repo and the Eagle export of 12/13 05:22.
The workbook `moulding_handoff.xlsx` has the detail; this page is the short version.

## What was done

- 49 moulding and poplar profiles were changed to random length (Eagle Tally 2) between 11/19 and 12/13.
- They now have 226 length SKUs holding 4,172 counted pieces, 44,058 linear feet, about $68,707 at cost.
- Each profile (header SKU) is sold and bought by the foot; each length SKU holds the pieces of one length, priced at the profile's $/ft x length.
- The header holds only the footage of open orders written before the count; its order point was cleared.
- 9 items were counted but stay regular SKUs: STR050-050, MOC2752, MOEBG512, ST063, STR038-050, STR050-063, SWR050-063, MOBA118, MOC1116 (PFJ, 10 ft metal reveals and stock sold by the foot).
- Count dates by sheet:
  - 11/19/2026: PCH1, PCH118.
  - 11/30/2026: L14P, L16P, L18P, L110P, L112P, MODY3357, MOC312, MOSCOOP35, MODY7714, MOEBG212.
  - 12/01/2026: L124P, MODY3275, MODY263MDF, MCC412.
  - 12/02/2026: MOSCOOP55, MOSCOOP7, MODY171.
  - 12/03/2026: L3434P, MODY7804.
  - 12/06/2026: L546P, MODY341.
  - 12/07/2026: L122P, MODY1570, MODY1870, MOAE4346B, MOAE4347, MOAE5306.
  - 12/08/2026: MODY2061, MODY2065, MODY1601, MODY164, MODY1661.
  - 12/09/2026: MODY1670, MODY193, MODY2220, MODY2220B, MODY3201, MODY364.
  - 12/10/2026: MODY5275, MODY7522, MODY7705-35, MODY7605-35, MODY9151.
  - 12/11/2026: MODY9155, MODY8075, MODY9175.
  - 12/13/2026: MOAE1470.
- The 12/11 and 12/13 sheets were entered 12/13; every SKU was checked against a fresh Eagle export at 3:41 pm (see Live check below).

## Order points (for purchasing)

- Method: the same min/max math the reorder project already uses, with its settings: lead time 1 week, review 1 week for weekly vendors (ALPIN is one) and 2 weeks for the rest.
- Order point = weekly sales x lead time + safety stock; max = order point + weekly sales x review weeks.
- Enter them on the length SKUs in pieces (columns Y and Z of the Order points sheet), never on the header: a Tally 2 header holds only committed footage, so Eagle would always call it low.
- 43 profiles sell often enough for an order point. The biggest by sales:
  - MODY3275 (CASING 3/4 X 2-3/4 PPLR): reorder at 2,605 LF, order up to 3,374 LF (8': 145, 9': 54, 10': 83, 12': 23, 16': 40).
  - L16P (1" X 6" POPLAR): reorder at 1,149 LF, order up to 1,731 LF (8': 178, 12': 27).
  - L14P (1" X 4" POPLAR): reorder at 1,086 LF, order up to 1,629 LF (8': 134, 12': 40, 16': 6).
  - L18P (1" X 8" POPLAR): reorder at 565 LF, order up to 848 LF (8': 48, 12': 40).
  - MOAE4347 (CASING 1-1/16X3-9/16 PPLR): reorder at 746 LF, order up to 933 LF (10': 79, 16': 10).
  - L112P (1" X 12" POPLAR): reorder at 313 LF, order up to 470 LF (8': 46, 12': 10).
  - PCH118 (POLE CHROME 1 1/4"): reorder at 306 LF, order up to 459 LF (4': 5, 5': 16, 6': 8, 8': 10, 10': 6, 12': 16).
  - MODY3201 (CASING 3/4 X 2 PPLR): reorder at 914 LF, order up to 1,143 LF (8': 31, 10': 91).
- Sales dropped off, check before buying: MOC312 sold about 27 LF a month over the last 3 months against 1,191 for the year; at the recent rate the order point would be 25 and the max 38.
- Sales dropped off, check before buying: L122P sold about 0 LF a month over the last 3 months against 228 for the year; at the recent rate the order point would be 1 and the max 2.
- Sales dropped off, check before buying: MOAE5306 sold about 16 LF a month over the last 3 months against 96 for the year; at the recent rate the order point would be 15 and the max 19.
- Sales dropped off, check before buying: MODY1601 sold about 0 LF a month over the last 3 months against 72 for the year; at the recent rate the order point would be 1 and the max 2.
- Sales dropped off, check before buying: MODY7605-35 sold about 7 LF a month over the last 3 months against 83 for the year; at the recent rate the order point would be 7 and the max 11.
- Sales dropped off, check before buying: MODY9155 sold about 30 LF a month over the last 3 months against 154 for the year; at the recent rate the order point would be 28 and the max 35.
- Sales dropped off, check before buying: MODY8075 sold about 40 LF a month over the last 3 months against 164 for the year; at the recent rate the order point would be 37 and the max 47.
- Sales dropped off, check before buying: MODY9175 sold about 40 LF a month over the last 3 months against 187 for the year; at the recent rate the order point would be 37 and the max 47.
- 4 profiles sell in fewer than 4 months a year; give them no order point and buy against customer orders: MODY1870, MODY2065, MODY1670, MODY7522.
- No sales in 12 months, do not reorder: MODY1661, MODY9151.
- More than 12 months on hand, hold off buying: MODY1570 (16 mo), MODY1870 (187 mo), MODY164 (34 mo), MODY364 (17 mo), MODY7522 (64 mo).
- Below the order point now: MOC312, MOSCOOP35, MODY7714, MOEBG212, MODY263MDF, MOSCOOP55, MODY341, MOAE4347, MODY2220, MODY7605-35.

## Cycle counting

- Class by 12-month sales dollars: A (21 SKUs) monthly, B (16) quarterly, C (21) twice a year.
- The Cycle count sheet prints one block per bin in walk order, every length a row with its crayon color and a blank Counted column.
- Hide the Expected column before printing for a blind count.
- Post counts through PIP, Selected Items Only, one profile's SKU range, zero first (PIP finalize adds to on hand).
- The Tally tablet app (Phase B of this repo) already has a Count screen that does the same with one tap per stick.

## Yard moves

- No yard or rack map exists, so the bin code was read as M + bay + row letter + slot, with M01 nearest the cutting and loading area and row A at the floor.
- Please confirm those three points on a walk; the builder re-ranks everything when they change.
- Fast sellers sitting far or high (A items with a reach score of 4 or more): L124P (M07J1), MODY3275 (M06J1), MODY263MDF (M07A7), MODY2220B (M05J3), MODY3201 (M04L5).
- The Yard placement sheet pairs each of them with a slow item in a good slot to swap with, and estimates the space each needs at max stock.

## Top 10 things to fix or add

1. Finish entering the 12/11 and 12/13 sheets, then check Eagle against `expected_state.csv` (header on hand = committed, order point cleared, Last Phys Inv set).
1. Clear the order points still on Tally 2 headers (PCH1, PCH118, L14P, L16P, L18P) and put the per-length order points from the Order points sheet on the length SKUs.
1. Move stock that sits on headers back where it belongs: L16P, MOSCOOP7, MOSCOOP55 (details in Issues & upgrades).
1. Set the prime vendor on 17 headers and on every length SKU, so suggested orders and the vendor sheet work.
1. Give ST063 a retail price; it rings at $0.
1. Owner decision on the six PFJ profiles converted before the PFJ rule (MCC412, MOC312, MOSCOOP35, MOEBG212, MOSCOOP55, MOSCOOP7): keep, or revert to regular like MOC2752.
1. Do not reorder MOC312 on its 12-month rate: its sales stopped in May when the 17 ft PFJ casings started; confirm with the owner.
1. Fix header bins that differ from their lengths: L14P, L18P, MOC312, MOEBG212, MODY263MDF.
1. Settle the duplicate descriptions (MODY7705-35 vs MODY7605-35, MODY2220 vs MODY3357, MOAE4346B vs MODY7714) so the counter picks the right one.
1. Add the LF roll-up to the reorder low-stock report and give purchasing real lead times per moulding vendor (all are planned at 1 week today).

## Files

- `docs/handoff/moulding_handoff.xlsx` - Random length, Profiles, Regular SKUs, Order points, Cycle count, Yard placement, Issues & upgrades, Eagle export check.
- `docs/handoff/expected_state.csv` - 284 rows (sku, kind, expected_qoh, unit, bin, last_phys_date, source_batch) to check against live Eagle.
- `docs/handoff/build_handoff.py` - rebuilds all of the above; it reads only, and never loads the Eagle driver.

## Live check 12/13 3:41 pm

- A fresh Eagle item export was compared with `expected_state.csv`: 250 of 284 SKUs matched exactly.
- Most of the rest differ only by sales made after the count (each has a last sale date after its count date).
- Fixed the same afternoon: MODY9175-11 count of 3 posted; MOSCOOP7 (384 LF) and MOSCOOP55 (8 LF) header stock that double counted the lengths set to 0; header order points cleared on PCH1, PCH118, L14P, L16P, L18P; header bins set on L14P (M05E7), L18P (M05F5), MOC312 (M02A5), MOEBG212 (M02A1); Last Phys Inv set on PCH1, PCH118, L124P8, L124P12, L124P16.
- Needs a person: L16P had 1,200 LF received on 12/13 to the header instead of by length, so the header shows 1,732 LF against 532 committed. The receipt should be corrected to length SKUs (credit the header line, receive the pieces by length).
- Needs a person: MODY263MDF header bin is M01A7 but its lengths are in M07A7; confirm which is right.
- Needs a person: MOC2752 shows 5 on hand against 69 counted on 12/06 and 44 committed; confirm the sales since the count.
- MOBA118 (baluster FJ) count read as 44 sticks = 704 FT; the sheet's 16 ft box looked like "44" with an extra stroke.
