# Space Probes Data Scraper & Pipeline

Welcome to the data gathering and compilation subsystem for the Space Probes Timeline. This area is dedicated to scraping, parsing, cross-referencing, and synthesizing the database that powers our timeline visualization.

## 📁 Directory Structure & Review Map

The scraping area has been streamlined to contain only the necessary, clean source files:

```bash
scraper/
├── practice.ipynb          # 📓 Exploratory sandbox & Jupyter Notebook (your playground)
├── generate_database.py    # ⚙️ Unified, production-ready Python pipeline script
├── README.md               # 📖 This review and guide document
└── data/                   # 📦 Raw catalogs and source materials
    ├── solar_system_probes.html        # Local copy of Wikipedia's Solar System probes page
    ├── solar_system_probes_files/      # Supporting web assets for the HTML page
    ├── lprcat.tsv                      # JCAT Lunar Probe Registry (chronology of lunar phases)
    ├── landercat.tsv                   # JCAT Landers Registry (precise landing dates)
    ├── deepcat.tsv                     # JCAT Deep Space Registry (heliocentric/solar chronologies)
    └── all_ll2_probes.json             # Launch Library 2 cache backup (for reference)
```

---

## ⚙️ The Unified Data Pipeline (`generate_database.py`)

All parsing, cross-referencing, cleaning, and cache-fetching operations have been consolidated into **a single, deterministic, well-documented Python pipeline script**. 

```mermaid
graph TD
    A[Wikipedia HTML Tables] -->|Step 1: Extract Locked Names & Dests| B(Spacecraft Basis List)
    C[JCAT TSV Catalogs] -->|Step 2: Match & Extract Dates| D(Chronological Event Resolver)
    E[Wikidata SPARQL & Wikipedia API] -->|Step 3: Fetch Patches & Fallbacks| F(Image Cache)
    B --> G[Database Compiler]
    D --> G
    F --> G
    G -->|Step 4: Prune & Deduplicate| H[frontend/public/probes.json]
```

### 1. The Core Principles of the Pipeline
* **Wikipedia is the Absolute Basis**: Spacecraft names and general target destinations are parsed strictly from the Wikipedia tables. They are **never** overwritten, dropped, or modified by external databases. If a probe is not in the Wikipedia table, it does not get added.
* **Deterministic JCAT Dates**: We look up the exact encounter dates from Jonathan McDowell's Space Report (JCAT) records (`lander`, `lpr`, and `deep` catalogs) to replace estimated or missing Wikipedia dates with precise timestamps.
* **Smart Staged Image Fetching**: Mission patches, spacecraft images, and logos are retrieved using a robust fallback chain:
  1. Wikidata Logo/Patch Property (`P154`)
  2. Wikidata Image Property (`P18`)
  3. Wikipedia PageImages API (infobox thumbnail fallback)
* **Consecutive Destination Deduplication**: Cleans up duplicate travel hops where a probe lists the same location multiple times in a row.
* **Interstellar Manual Overrides**: Hardcodes precise official Voyager 1 & 2 interstellar boundary dates ("2012-08-25" and "2018-11-05" respectively).

---

## 🚀 How to Run the Pipeline

You can run the script using any local Python 3 environment.

### 1. Install Requirements
The script uses standard scientific and scraping libraries:
```bash
pip install pandas beautifulsoup4 requests
```

### 2. Execute
Run the script from the `scraper/` directory:
```bash
python3 generate_database.py
```

### 3. Pipeline Output
The script automatically builds the data and writes the compiled JSON payload containing **172 unique probes** to:
1. `frontend/public/probes.json` (development hot-reloading)
2. `frontend/dist/probes.json` (production distribution bundle)
