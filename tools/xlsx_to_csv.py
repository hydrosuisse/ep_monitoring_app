"""Excel (data/*.xlsx, Blatt main_table) -> site/data.csv  (läuft automatisch in GitHub Actions)

Lokal:  pip install openpyxl  &&  python tools/xlsx_to_csv.py
"""
import csv, glob, os, sys
import openpyxl

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHEET = "main_table"
REQUIRED = [
    "Produktion_bereinigt_00_bis17_est", "Obiettivi_Mantelerlass",
    "WWB_KKW50", "WWB_KKW60", "Zero_Basis_KKW50", "Zero_Basis_KKW60", "Zero_A_KKW50", "Zero_A_KKW60",
    "Zero_B_KKW50", "Zero_B_KKW60", "Zero_C_KKW50", "Zero_C_KKW60",
    "Sz1_Anforderungen_wie_bisher", "Sz2_erhoehte_Anforderung_Mindestwassertiefe",
    "Sz3_erhoehte_Anforderungen_Auen", "Sz4_simultan_dynamische_Dotation",
]


def fail(msg):
    print("::error::" + msg)
    sys.exit(1)


files = [f for f in glob.glob(os.path.join(ROOT, "data", "*.xlsx")) if not os.path.basename(f).startswith("~$")]
if len(files) != 1:
    fail(f"Im Ordner data/ muss genau eine .xlsx-Datei liegen (gefunden: {len(files)}: {[os.path.basename(f) for f in files]}).")
src = files[0]

wb = openpyxl.load_workbook(src, data_only=True, read_only=True)
if SHEET not in wb.sheetnames:
    fail(f"Blatt '{SHEET}' fehlt in {os.path.basename(src)} (vorhanden: {wb.sheetnames}).")
it = wb[SHEET].iter_rows(values_only=True)
head = [str(c).strip() if c is not None else "" for c in next(it)[:3]]
if head != ["Jahr", "Indicatori", "Values"]:
    fail(f"Spaltenköpfe in A1:C1 sind {head}, erwartet: ['Jahr', 'Indicatori', 'Values'].")

rows = []
for r in it:
    j, ind, v = (list(r) + [None, None, None])[:3]
    if j is None or ind is None or v is None:
        continue
    if isinstance(j, bool) or isinstance(v, bool) or not isinstance(j, (int, float)) or not isinstance(v, (int, float)):
        continue  # Text, Fehlerwerte (#N/A) usw.
    rows.append((int(j), str(ind).strip(), float(v)))

missing = [k for k in REQUIRED if k not in {r[1] for r in rows}]
if missing:
    fail("Diese Reihen fehlen im Blatt main_table: " + ", ".join(missing))
if not any(r[1] == "Produktion_bereinigt_00_bis17_est" and r[0] == 2025 for r in rows):
    fail("Produktion_bereinigt_00_bis17_est braucht einen Wert für 2025 (Startpunkt des Zielpfads).")

out = os.path.join(ROOT, "site", "data.csv")
with open(out, "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f, quoting=csv.QUOTE_NONNUMERIC, lineterminator="\n")
    w.writerow(["Jahr", "Indicatori", "Values"])
    w.writerows(rows)
print(f"{os.path.basename(src)} -> site/data.csv: {len(rows)} Zeilen")
