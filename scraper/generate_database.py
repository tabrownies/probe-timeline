import pandas as pd
from bs4 import BeautifulSoup
import re
import json
import os
import requests
from datetime import datetime, timedelta
from urllib.parse import unquote, quote

# ==========================================
# 1. CONFIGURATION & FILE PATHS
# ==========================================
PROJECT_DIR = '/Users/timothy/Documents/Projects (Github)/spaceProbes'
SCRAPER_DIR = os.path.join(PROJECT_DIR, 'scraper')

# Input catalog paths
HTML_PATH = os.path.join(SCRAPER_DIR, 'data/solar_system_probes.html')
LPR_PATH = os.path.join(SCRAPER_DIR, 'data/lprcat.tsv')
LANDER_PATH = os.path.join(SCRAPER_DIR, 'data/landercat.tsv')
DEEP_PATH = os.path.join(SCRAPER_DIR, 'data/deepcat.tsv')

# Cache and Output paths
LOGOS_CACHE_PATH = '/Users/timothy/.gemini/antigravity/brain/e8820670-4dae-4cb8-a25f-77599e3c22df/scratch/wikidata_logos.json'
PUBLIC_OUTPUT_PATH = os.path.join(PROJECT_DIR, 'frontend/public/probes.json')
DIST_OUTPUT_PATH = os.path.join(PROJECT_DIR, 'frontend/dist/probes.json')

# Target body filters and mappings
MAJOR_BODIES = {
    "Earth", "Luna", "SEL1", "SEL2", "L1", "L2", "Mercury", "Venus", "Mars", 
    "Phobos", "Deimos", "Jupiter", "Io", "Europa", "Ganymede", "Callisto", 
    "Amalthea", "Saturn", "Titan", "Enceladus", "Tethys", "Dione", "Rhea", 
    "Mimas", "Iapetus", "Phoebe", "Hyperion", "Uranus", "Ariel", "Umbriel", 
    "Titania", "Oberon", "Miranda", "Neptune", "Triton", "Proteus", "Nereid", 
    "Pluto", "Charon", "Sun", "HCO"
}

DEST_TARGETS = {
    "Sun": ["Sun", "HCO", "SEL1", "SEL2", "L1", "L2"],
    "Mercury": ["Mercury"],
    "Venus": ["Venus"],
    "Mars": ["Mars"],
    "Jupiter": ["Jupiter"],
    "Saturn": ["Saturn"],
    "Uranus": ["Uranus"],
    "Neptune": ["Neptune"],
    "Pluto": ["Pluto"],
    "Asteroid": [], 
    "Comet": [],
    "Kuiper": [],
    "Interstellar": ["HCO", "Sun"]
}

SYNONYMS = {
    "pioneer6a": "pioneer6", "pioneer7b": "pioneer7", "pioneer8c": "pioneer8", "pioneer9d": "pioneer9",
    "heliosa": "helios1", "heliosb": "helios2",
    "phobos1": "fobos1", "phobos2": "fobos2",
    "marsexplorationroveraspirit": "spiritrover",
    "marsexplorationroverbopportunity": "opportunityrover",
    "marspathfinder": "saganmemorialstation",
    "emiratesmarsmission": "misabaralamal",
    "viking1orbiter": "viking1", "viking2orbiter": "viking2",
    "viking1lander": "vikinglander1", "viking2lander": "vikinglander2",
    "change1": "change1", "change2": "change2", "change3": "change3", "change4": "change4", "change5": "change5",
    "lcross": "lcrossshepherdingsc"
}

MONTHS = {
    'jan': '01', 'feb': '02', 'mar': '03', 'apr': '04', 'may': '05', 'jun': '06',
    'jul': '07', 'aug': '08', 'sep': '09', 'oct': '10', 'nov': '11', 'dec': '12'
}

# ==========================================
# 2. UTILITY & CLEANING FUNCTIONS
# ==========================================
def clean_wiki_name(name):
    # Remove footnotes (e.g. [1]) and status indicators (e.g. †, *)
    name = re.sub(r'\[\d+\]', '', str(name)).strip()
    name = name.replace('†', '').replace('*', '').strip()
    return name

def normalize_string(s):
    if not isinstance(s, str):
        return ""
    s_no_paren = re.sub(r'\(.*?\)', '', s)
    s_no_brackets = re.sub(r'\[.*?\]', '', s_no_paren)
    return re.sub(r'[^a-zA-Z0-9]', '', s_no_brackets).lower()

def parse_date(date_str):
    if not isinstance(date_str, str):
        return None
    date_str = date_str.replace('?', '').replace('~', '').strip()
    
    # 0. Month YYYY or MMM YYYY (e.g. "November 2018", "Dec 2025")
    match = re.match(r'^([a-zA-Z]+)\s+(\d{4})', date_str)
    if match:
        month_name, year = match.groups()
        month = MONTHS.get(month_name[:3].lower())
        if month:
            return f"{year}-{month}-01"
            
    # 1. DD Month YYYY (e.g. "23 Jan 2000")
    match = re.match(r'^(\d{1,2})\s+([a-zA-Z]+)\s+(\d{4})', date_str)
    if match:
        day, month_name, year = match.groups()
        month = MONTHS.get(month_name[:3].lower())
        if month:
            return f"{year}-{month}-{int(day):02d}"
            
    # 2. YYYY MMM DD (e.g. "1979 Apr 30")
    match = re.match(r'^(\d{4})\s+([a-zA-Z]{3})\s+(\d{1,2})', date_str)
    if match:
        year, month_name, day = match.groups()
        month = MONTHS.get(month_name.lower())
        if month:
            return f"{year}-{month}-{int(day):02d}"
            
    # 3. YYYY MMM (e.g. "1979 Apr")
    match = re.match(r'^(\d{4})\s+([a-zA-Z]{3})', date_str)
    if match:
        year, month_name = match.groups()
        month = MONTHS.get(month_name.lower())
        if month:
            return f"{year}-{month}-01"
            
    # 4. YYYY-MM-DD (e.g. "1977-09-07")
    match = re.match(r'^(\d{4})-(\d{2})-(\d{2})', date_str)
    if match:
        year, month, day = match.groups()
        return f"{year}-{month}-{day}"
        
    # 5. YYYY (e.g. "1979")
    match = re.match(r'^(\d{4})', date_str)
    if match:
        return f"{match.group(1)}-01-01"
        
    return None

def map_origin(org_str):
    if not isinstance(org_str, str):
        return ["OTHER"]
    org_str = org_str.upper()
    origins = []
    
    if any(k in org_str for k in ["NASA", "JPL", "USAF", "DARPA", "NOAA", "ABMA", "GSFC", "ARC", "LARCN", "MSC"]):
        origins.append("NASA")
    if any(k in org_str for k in ["ESA", "CNES", "ASI", "DFVLR", "MBB", "ASTUK", "BOKT", "GERMANY", "UK"]):
        origins.append("ESA")
    if any(k in org_str for k in ["SU", "RU", "USSR", "ROSCOSMOS", "OKB", "IKI", "TSKBEM", "NPOL", "RVSN", "NII88", "MOM", "SOVIET", "BABTS"]):
        origins.append("ROSCOSMOS")
    if any(k in org_str for k in ["ISRO", "INDIA", "IN"]):
        origins.append("ISRO")
    if any(k in org_str for k in ["JAXA", "ISAS", "JAPAN", "J"]):
        origins.append("JAXA")
    if any(k in org_str for k in ["CASC", "CNSA", "CHINA", "CN"]):
        origins.append("CNSA")
    if any(k in org_str for k in ["UAE", "UAESA", "MBRSC"]):
        origins.append("UAESA")
    if any(k in org_str for k in ["KARI", "KOREA", "KR"]):
        origins.append("KARI")
    if any(k in org_str for k in ["ISA", "IRAN", "IR"]):
        origins.append("ISA")
        
    return origins if origins else ["OTHER"]

# ==========================================
# 3. INTERACTIVE WIKIPEDIA / WIKIDATA MEDIA SCRAPER
# ==========================================
def resolve_wikipedia_canonical_titles(titles_list):
    canonical_map = {}
    batch_size = 50
    headers = {'User-Agent': 'SpaceProbesTimelineBot/1.0 (myemail@example.com)'}
    
    for i in range(0, len(titles_list), batch_size):
        batch = titles_list[i:i+batch_size]
        url = "https://en.wikipedia.org/w/api.php"
        params = {"action": "query", "titles": "|".join(batch), "redirects": 1, "format": "json"}
        
        try:
            r = requests.get(url, params=params, headers=headers)
            r.raise_for_status()
            data = r.json()
            redirects = {redir['from']: redir['to'] for redir in data.get('query', {}).get('redirects', [])}
            for t in batch:
                canonical = redirects.get(t, t)
                canonical_map[t] = canonical.replace(' ', '_')
        except Exception as e:
            print(f"Error resolving page titles batch: {e}")
            for t in batch:
                canonical_map[t] = t.replace(' ', '_')
    return canonical_map

def fetch_wikipedia_pageimages(canonical_titles):
    pageimages = {}
    batch_size = 50
    headers = {'User-Agent': 'SpaceProbesTimelineBot/1.0 (myemail@example.com)'}
    canonical_titles = [t for t in canonical_titles if t]
    
    for i in range(0, len(canonical_titles), batch_size):
        batch = canonical_titles[i:i+batch_size]
        url = "https://en.wikipedia.org/w/api.php"
        params = {"action": "query", "titles": "|".join([t.replace('_', ' ') for t in batch]), "prop": "pageimages", "piprop": "original", "format": "json", "redirects": 1}
        
        try:
            r = requests.get(url, params=params, headers=headers)
            r.raise_for_status()
            data = r.json()
            pages = data.get('query', {}).get('pages', {})
            for page_id, page_info in pages.items():
                title = page_info.get('title', '').replace(' ', '_')
                original_img = page_info.get('original', {}).get('source', '')
                if original_img:
                    pageimages[title] = original_img
        except Exception as e:
            print(f"Error fetching pageimages: {e}")
    return pageimages

def run_advanced_media_scraper(wiki_probes):
    print("\n>>> STARTING WIKIDATA & WIKIPEDIA LOGO SCRAPER <<<")
    raw_titles = []
    for p in wiki_probes:
        url = p.get('wikipediaUrl', '')
        if url:
            match = re.search(r'/wiki/(.+)$', url)
            if match:
                raw_titles.append(unquote(match.group(1)).strip())
                
    print("Step A: Resolving Wikipedia redirects...")
    canonical_map = resolve_wikipedia_canonical_titles(raw_titles)
    
    print("Step B: Scraping Wikipedia infobox pageimages...")
    canonical_titles_list = list(set(canonical_map.values()))
    wikipedia_images = fetch_wikipedia_pageimages(canonical_titles_list)
    
    print("Step C: Querying Wikidata SPARQL endpoint...")
    WIKIDATA_ENDPOINT = "https://query.wikidata.org/sparql"
    headers = {'User-Agent': 'SpaceProbesTimelineBot/1.0 (myemail@example.com)'}
    article_uris = [f"<https://en.wikipedia.org/wiki/{quote(t)}>" for t in set(canonical_map.values())]
    
    wikidata_results = {}
    batch_size = 80
    for i in range(0, len(article_uris), batch_size):
        uris_str = " ".join(article_uris[i:i+batch_size])
        query = f"""
        SELECT ?probe ?probeLabel ?article ?logo ?image WHERE {{
          VALUES ?article {{ {uris_str} }}
          ?article schema:about ?probe.
          OPTIONAL {{ ?probe wdt:P154 ?logo. }}
          OPTIONAL {{ ?probe wdt:P18 ?image. }}
          SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en". }}
        }}
        """
        try:
            r = requests.get(WIKIDATA_ENDPOINT, params={'format': 'json', 'query': query}, headers=headers, timeout=60)
            r.raise_for_status()
            for row in r.json().get('results', {}).get('bindings', []):
                article_url = row.get('article', {}).get('value', '')
                logo_url = row.get('logo', {}).get('value', '')
                image_url = row.get('image', {}).get('value', '')
                qid = row.get('probe', {}).get('value', '').split('/')[-1]
                label = row.get('probeLabel', {}).get('value', '')
                
                if article_url:
                    match = re.search(r'/wiki/(.+)$', article_url)
                    if match:
                        wikidata_results[unquote(match.group(1)).strip().replace(' ', '_')] = {
                            'qid': qid, 'label': label, 'logo': logo_url, 'image': image_url
                        }
        except Exception as e:
            print(f"Error querying Wikidata batch: {e}")
            
    # Combine results
    logo_db = {}
    for raw_t, canonical_t in canonical_map.items():
        info = wikidata_results.get(canonical_t)
        wiki_img = wikipedia_images.get(canonical_t, '')
        logo_data = {'logo': '', 'image': '', 'wikipedia_image': wiki_img, 'qid': ''}
        if info:
            logo_data.update({'logo': info['logo'], 'image': info['image'], 'qid': info['qid']})
        logo_db[raw_t] = logo_data
        logo_db[canonical_t] = logo_data
        
    os.makedirs(os.path.dirname(LOGOS_CACHE_PATH), exist_ok=True)
    with open(LOGOS_CACHE_PATH, 'w') as f:
        json.dump(logo_db, f, indent=2)
    print(f"Media metadata cache successfully saved to scratch directory.")
    return logo_db

# ==========================================
# 4. DETERMINISTIC JCAT DATA ENCOUNTER RESOLVER
# ==========================================
def get_jcat_launch_date(lpr, lander, deep, norm_name):
    lookup_name = SYNONYMS.get(norm_name, norm_name)
    # Check deepcat
    matches = deep[deep['Name'].apply(normalize_string) == lookup_name]
    if not matches.empty and pd.notna(matches.iloc[0]['LDate']):
        parsed = parse_date(matches.iloc[0]['LDate'])
        if parsed:
            return parsed
    # Check lprcat
    matches = lpr[lpr['Name'].apply(normalize_string) == lookup_name]
    if not matches.empty and pd.notna(matches.iloc[0]['LDate']):
        parsed = parse_date(matches.iloc[0]['LDate'])
        if parsed:
            return parsed
    # Check landercat
    matches = lander[lander['Name'].apply(normalize_string) == lookup_name]
    if not matches.empty and pd.notna(matches.iloc[0]['LaunchDate']):
        parsed = parse_date(matches.iloc[0]['LaunchDate'])
        if parsed:
            return parsed
    return "1970-01-01"

def get_deterministic_dates(lpr, lander, deep, raw_name, norm_name, dest):
    lookup_name = SYNONYMS.get(norm_name, norm_name)
    targets = DEST_TARGETS.get(dest, [])
    
    DANGEROUS_PREFIXES = {
        "pioneer", "luna", "zond", "venera", "mars", "sputnik", 
        "cosmos", "kosmos", "explorer", "mariner", "surveyor", 
        "viking", "vega", "pioneere", "va"
    }
    
    encounter_events = []
    
    # A. Check landers in landercat
    lander_matches = lander[lander['Name'].apply(normalize_string) == lookup_name]
    if lander_matches.empty and lookup_name not in DANGEROUS_PREFIXES:
        lander_matches = lander[lander['Name'].apply(lambda x: lookup_name in normalize_string(x) if pd.notna(x) else False)]
        
    if not lander_matches.empty:
        world_matches = lander_matches[lander_matches['World'].apply(lambda x: x in targets if pd.notna(x) else False)] if targets else lander_matches[~lander_matches['World'].isin(MAJOR_BODIES)]
        for _, r in world_matches.iterrows():
            if pd.notna(r['LandDate']):
                parsed = parse_date(r['LandDate'])
                if parsed:
                    encounter_events.append((parsed, r['World']))
                    
    # B. Check active phases in lprcat
    lpr_matches = lpr[lpr['Name'].apply(normalize_string) == lookup_name]
    if lpr_matches.empty and lookup_name not in DANGEROUS_PREFIXES:
        lpr_matches = lpr[lpr['Name'].apply(lambda x: lookup_name in normalize_string(x) if pd.notna(x) else False)]
        
    EXCLUDED_STATUSES = ["EO", "EAO", "REL", "R", "D", "REL?", "EO?"]
    if not lpr_matches.empty:
        # Match phase starts (Primary target)
        primary_matches = lpr_matches[lpr_matches['Primary'].apply(lambda x: x in targets if pd.notna(x) else False)] if targets else lpr_matches[~lpr_matches['Primary'].isin(MAJOR_BODIES)]
        if not primary_matches.empty:
            valid_matches = primary_matches[~primary_matches['Status'].str.strip().isin(EXCLUDED_STATUSES).fillna(False)]
            if valid_matches.empty:
                valid_matches = primary_matches
            for _, r in valid_matches.iterrows():
                if pd.notna(r['SDate']):
                    parsed = parse_date(r['SDate'])
                    if parsed:
                        encounter_events.append((parsed, r['Primary']))
                        
        # Match phase departures (Dest target)
        dest_matches = lpr_matches[lpr_matches['Dest'].apply(lambda x: x in targets if pd.notna(x) else False)] if targets else lpr_matches[~lpr_matches['Dest'].isin(MAJOR_BODIES)]
        for _, r in dest_matches.iterrows():
            if pd.notna(r['DDate']):
                parsed = parse_date(r['DDate'])
                if parsed:
                    encounter_events.append((parsed, r['Dest']))
                         
    # C. Check deepcat for Sun/Solar probes
    if dest == "Sun":
        deep_matches = deep[deep['Name'].apply(normalize_string) == lookup_name]
        if deep_matches.empty:
            deep_matches = deep[deep['Name'].apply(lambda x: lookup_name in normalize_string(x) if pd.notna(x) else False)]
        if not deep_matches.empty:
            # Check starts
            sun_matches = deep_matches[deep_matches['Primary'].isin(["Sun", "HCO", "Earth"]) | deep_matches['Dest'].isin(["Sun", "HCO"])]
            for _, r in sun_matches.iterrows():
                if pd.notna(r['SDate']):
                    parsed = parse_date(r['SDate'])
                    if parsed:
                        encounter_events.append((parsed, r['Primary']))
            # Check departures
            dest_matches = deep_matches[deep_matches['Dest'].isin(["Sun", "HCO"])]
            for _, r in dest_matches.iterrows():
                if pd.notna(r['DDate']):
                    parsed = parse_date(r['DDate'])
                    if parsed:
                        encounter_events.append((parsed, r['Dest']))
                        
    # Filter 90-day duplicates
    if encounter_events:
        sorted_events = sorted(list(set(encounter_events)), key=lambda x: x[0])
        filtered_events = []
        for d_str, specific_loc in sorted_events:
            d_obj = datetime.strptime(d_str, "%Y-%m-%d")
            is_dup = False
            for kept_str, _ in filtered_events:
                kept_obj = datetime.strptime(kept_str, "%Y-%m-%d")
                if abs((d_obj - kept_obj).days) < 90:
                    is_dup = True
                    break
            if not is_dup:
                filtered_events.append((d_str, specific_loc))
        return filtered_events
        
    return []

# ==========================================
# 5. CORE EXECUTION PIPELINE
# ==========================================
def main():
    print("==================================================")
    print("          STARTING UNIFIED DATA PIPELINE          ")
    print("==================================================")
    
    # ----------------------------------------------
    # STEP 1: Parse Wikipedia HTML Tables (The Absolute Basis)
    # ----------------------------------------------
    print("\n[Step 1] Parsing absolute spacecraft basis from Wikipedia tables HTML...")
    with open(HTML_PATH, 'r') as file:
        content = file.read()

    soup = BeautifulSoup(content, "html.parser")
    tables = soup.find_all(class_="wikitable")
    
    wiki_tables_key = [
        "Sun", "Sun", "Sun", "Mercury", "Venus", "Venus", "Venus", "Venus",
        "Mars", "Mars", "Mars", "Mars", "Mars", "Mars", "Mars", "Mars",
        "Asteroid", "Jupiter", "Jupiter", "Saturn", "Saturn", "Uranus", "Neptune",
        "Pluto", "Comet", "Kuiper", "Interstellar"
    ]
    
    all_wiki_probes = []
    for idx in range(min(len(wiki_tables_key), len(tables))):
        table = tables[idx]
        dest = wiki_tables_key[idx]
        rows = table.find_all('tr')
        if not rows:
            continue
            
        headers = [th.get_text().strip() for th in rows[0].find_all(['th', 'td'])]
        spacecraft_idx = next((i for i, h in enumerate(headers) if "spacecraft" in h.lower()), 0)
        org_idx = next((i for i, h in enumerate(headers) if "organization" in h.lower()), -1)
        date_idx = next((i for i, h in enumerate(headers) if "date" in h.lower()), -1)
        type_idx = next((i for i, h in enumerate(headers) if "type" in h.lower()), -1)
        notes_idx = next((i for i, h in enumerate(headers) if "notes" in h.lower() or "remarks" in h.lower() or "description" in h.lower()), -1)
        
        for row in rows[1:]:
            cells = row.find_all(['td', 'th'])
            if not cells or len(cells) <= spacecraft_idx:
                continue
                
            spacecraft_cell = cells[spacecraft_idx]
            link = spacecraft_cell.find('a')
            if not link:
                continue # STRICT: Skip Ulysses sub-phase years and layout placeholders
                
            href = link.get('href')
            if not href or href.startswith('#') or 'redlink=1' in href:
                continue
                
            wiki_url = href if href.startswith('http') else f"https://en.wikipedia.org{href}"
            name_raw = spacecraft_cell.get_text(separator=' ').strip()
            name_clean = clean_wiki_name(name_raw)
            
            org = cells[org_idx].get_text(separator=' ').strip() if org_idx != -1 and len(cells) > org_idx else ""
            date_raw = cells[date_idx].get_text(separator=' ').strip() if date_idx != -1 and len(cells) > date_idx else ""
            type_val = cells[type_idx].get_text(separator=' ').strip() if type_idx != -1 and len(cells) > type_idx else ""
            notes_val = cells[notes_idx].get_text(separator=' ').strip() if notes_idx != -1 and len(cells) > notes_idx else ""
            is_gravity_assist = "gravity assist" in type_val.lower() or "gravity assist" in notes_val.lower()
            
            all_wiki_probes.append({
                'name': name_clean, 'dest': dest, 'org': org, 'date_raw': date_raw, 'wikipediaUrl': wiki_url, 'is_gravity_assist': is_gravity_assist
            })
            
    print(f"Successfully extracted {len(all_wiki_probes)} spacecraft destination records.")
    
    # Deduplicate and establish exact basis
    deduped_probes = {}
    for p in all_wiki_probes:
        name = p['name']
        dest = p['dest']
        org = p['org']
        date_raw = p['date_raw']
        wiki_url = p['wikipediaUrl']
        is_gravity_assist = p.get('is_gravity_assist', False)
        norm = normalize_string(name)
        
        if name not in deduped_probes:
            deduped_probes[name] = {
                'norm_name': norm, 'destinations': [], 'org': org, 'date_raw': date_raw, 'wikipediaUrl': wiki_url
            }
        # Keep all target destinations parsed from Wikipedia as chronological events
        deduped_probes[name]['destinations'].append((dest, date_raw, is_gravity_assist))
        
    print(f"Established basis of {len(deduped_probes)} unique space probes. General locations and names are locked.")
    
    # ----------------------------------------------
    # STEP 2: Fill in Dates and Targets using JCAT Databases
    # ----------------------------------------------
    print("\n[Step 2] Loading JCAT database catalogs...")
    lpr = pd.read_csv(LPR_PATH, sep='\t', comment='#', names=[
        'JCAT', 'Satcat', 'Launch_Tag', 'Piece', 'Type', 'Name', 'PLName', 'LDate', 'Parent', 'SDate', 'Primary', 'DDate', 'Status', 'Dest', 'Owner', 'State'
    ], usecols=range(16), low_memory=False)

    lander = pd.read_csv(LANDER_PATH, sep='\t', comment='#', names=[
        'JCAT', 'Piece', 'Name', 'Owner', 'State', 'World', 'Lon', 'Lat', 'LType', 'Status', 'LaunchDate', 'LandDate', 'OffDate'
    ], usecols=range(13), low_memory=False)

    deep = pd.read_csv(DEEP_PATH, sep='\t', comment='#', names=[
        'JCAT', 'Satcat', 'Launch_Tag', 'Piece', 'Type', 'Name', 'PLName', 'LDate', 'Parent', 'SDate', 'Primary', 'DDate', 'Status', 'Dest', 'Owner', 'State'
    ], usecols=range(16), low_memory=False)
    
    # ----------------------------------------------
    # STEP 3: Fetch Mission Patches & Fallbacks
    # ----------------------------------------------
    print("\n[Step 3] Resolving and fetching mission patches...")
    wikidata_logos = {}
    if os.path.exists(LOGOS_CACHE_PATH):
        try:
            with open(LOGOS_CACHE_PATH, 'r') as f:
                wikidata_logos = json.load(f)
            print("Loaded redirect-resolved logos/images cache successfully.")
        except Exception:
            pass
            
    if not wikidata_logos:
        wikidata_logos = run_advanced_media_scraper(deduped_probes.values())
        
    def get_logo_url(raw_name, wiki_url):
        if wiki_url:
            match = re.search(r'/wiki/(.+)$', wiki_url)
            if match:
                title = unquote(match.group(1)).strip().replace(' ', '_')
                if title in wikidata_logos:
                    info = wikidata_logos[title]
                    return info.get('logo') or info.get('image') or info.get('wikipedia_image') or ""
        norm = normalize_string(raw_name)
        if raw_name in wikidata_logos:
            info = wikidata_logos[raw_name]
            return info.get('logo') or info.get('image') or info.get('wikipedia_image') or ""
        for k, info in wikidata_logos.items():
            if normalize_string(k) == norm:
                return info.get('logo') or info.get('image') or info.get('wikipedia_image') or ""
        return ""

    # ----------------------------------------------
    # STEP 4: Compile Final Database
    # ----------------------------------------------
    print("\n[Step 4] Resolving JCAT dates and target bodies chronologically...")
    probes_list = []
    missing_jcat_records = []
    
    for raw_name, info in deduped_probes.items():
        norm = info['norm_name']
        wiki_url = info['wikipediaUrl']
        logo_url = get_logo_url(raw_name, wiki_url)
        origins = [o.replace('ORIGIN_', '') for o in map_origin(info['org'])]
        
        destinations = []
        # ONLY fill in dates for the locations that we parsed from Wikipedia basis
        for dest, date_raw, is_gravity_assist in info['destinations']:
            events = get_deterministic_dates(lpr, lander, deep, raw_name, norm, dest)
            
            if not events:
                missing_jcat_records.append({
                    "name": raw_name,
                    "wikipediaUrl": wiki_url,
                    "missing_destination": dest,
                    "fallback_wikipedia_date": date_raw
                })
                continue
                
            for d_str, JCAT_world in events:
                specific_loc = JCAT_world
                if JCAT_world == "HCO" or (JCAT_world == "Earth" and dest == "Sun"):
                    specific_loc = "Heliocentric Orbit"
                elif JCAT_world == "SEL1":
                    specific_loc = "Sun-Earth L1"
                elif JCAT_world == "SEL2":
                    specific_loc = "Sun-Earth L2"
                elif JCAT_world == "Luna":
                    specific_loc = "Moon"
                    
                destinations.append({
                    "location": dest,
                    "specific_target": specific_loc,
                    "date": d_str,
                    "is_gravity_assist": is_gravity_assist
                })
                
        # Sort chronologically by date
        destinations = sorted(destinations, key=lambda x: x['date'])
        
        # Clean data: Deduplicate consecutive identical location visits
        deduped_destinations = []
        for d in destinations:
            if not deduped_destinations:
                deduped_destinations.append(d)
            else:
                if d["location"] != deduped_destinations[-1]["location"]:
                    deduped_destinations.append(d)
        destinations = deduped_destinations
        
        # Skip probes that have no successfully resolved JCAT dates at all
        if not destinations:
            continue
            
        probes_list.append({
            "name": raw_name,
            "wikipediaUrl": wiki_url,
            "origins": origins,
            "patch_url": logo_url,
            "destinations": destinations
        })
        
    # Apply manual corrections
    print("Applying Voyager 1 & 2 manual interstellar override corrections...")
    for p in probes_list:
        if p["name"] == "Voyager 1":
            for dest in p["destinations"]:
                if dest["location"] == "Interstellar":
                    dest["date"] = "2012-08-25"
            p["destinations"] = sorted(p["destinations"], key=lambda x: x["date"])
        elif p["name"] == "Voyager 2":
            for dest in p["destinations"]:
                if dest["location"] == "Interstellar":
                    dest["date"] = "2018-11-05"
            p["destinations"] = sorted(p["destinations"], key=lambda x: x["date"])
            
    # Sort entire database chronologically by first destination date
    probes_list = sorted(probes_list, key=lambda x: x.get("destinations", [{}])[0].get("date", "1970-01-01"))
    
    # Save output
    output_payload = {"probes": probes_list}
    with open(PUBLIC_OUTPUT_PATH, 'w') as f:
        json.dump(output_payload, f, indent=2)
    print(f"\nSuccessfully wrote {len(probes_list)} probes to {PUBLIC_OUTPUT_PATH}!")
    
    if os.path.exists(os.path.dirname(DIST_OUTPUT_PATH)):
        with open(DIST_OUTPUT_PATH, 'w') as f:
            json.dump(output_payload, f, indent=2)
        print(f"Successfully wrote {len(probes_list)} probes to {DIST_OUTPUT_PATH}!")
        
    # Save missing JCAT records report
    REPORT_PATH = os.path.join(SCRAPER_DIR, 'missing_jcat_data.txt')
    with open(REPORT_PATH, 'w') as f:
        f.write("==================================================\n")
        f.write("        MISSING JCAT CHRONOLOGICAL DATA REPORT     \n")
        f.write("==================================================\n\n")
        f.write("The following space probes and destinations had no matching active phases,\n")
        f.write("landing dates, or deep space events in Jonathan McDowell's JCAT catalogs.\n")
        f.write("These entries were safely excluded from the timeline visualization\n")
        f.write("to preserve JCAT database purity.\n\n")
        
        for idx, rec in enumerate(missing_jcat_records, 1):
            f.write(f"{idx}. Spacecraft: {rec['name']}\n")
            f.write(f"   Wikipedia: {rec['wikipediaUrl']}\n")
            f.write(f"   Missing Target: {rec['missing_destination']}\n")
            f.write(f"   Wikipedia Date: {rec['fallback_wikipedia_date']}\n\n")
            
    print(f"Successfully wrote missing data report containing {len(missing_jcat_records)} items to {REPORT_PATH}!")
    
    print("\n==================================================")
    print("         DATA PIPELINE COMPLETE SUCCESSFULLY      ")
    print("==================================================")

if __name__ == '__main__':
    main()
