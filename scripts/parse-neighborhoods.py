#!/usr/bin/env python3
"""
Parse cleaned neighborhood profiles into database-compatible format

Extracts structured data from Gemini-generated neighborhood profiles
and prepares SQL statements for database import.
"""

import re
import json
from pathlib import Path
from typing import Dict, List, Optional

class NeighborhoodParser:
    def __init__(self, cleaned_content_dir: Path):
        self.cleaned_content_dir = cleaned_content_dir
        self.neighborhoods = []
        
    def parse_neighborhood_section(self, text: str, name: str) -> Optional[Dict]:
        """Parse a single neighborhood section"""
        # Extract structured fields
        overview_match = re.search(r'\*\*Overview:\*\*\s*(.+?)(?=\d+\.|$)', text, re.DOTALL)
        median_rent_match = re.search(r'\*\*Median Rent:\*\*\s*(.+?)(?=\d+\.|$)', text, re.DOTALL)
        demographics_match = re.search(r'\*\*Demographics:\*\*\s*(.+?)(?=\d+\.|$)', text, re.DOTALL)
        housing_stock_match = re.search(r'\*\*Housing Stock:\*\*\s*(.+?)(?=\d+\.|$)', text, re.DOTALL)
        transit_match = re.search(r'\*\*Transit Access:\*\*\s*(.+?)(?=\d+\.|$)', text, re.DOTALL)
        amenities_match = re.search(r'\*\*Top Amenities:\*\*\s*(.+?)(?=\d+\.|$)', text, re.DOTALL)
        schools_match = re.search(r'\*\*Schools:\*\*\s*(.+?)(?=\d+\.|$)', text, re.DOTALL)
        vibe_match = re.search(r'\*\*Vibe:\*\*\s*(.+?)(?=\d+\.|$|##)', text, re.DOTALL)
        
        # Clean extracted text
        def clean_field(match):
            if not match:
                return None
            text = match.group(1).strip()
            # Remove trailing numbers and periods
            text = re.sub(r'\s*\d+\.\s*$', '', text)
            # Clean up whitespace
            text = re.sub(r'\s+', ' ', text).strip()
            return text if text and text != "Data not available" and text != "Data not available." else None
        
        overview = clean_field(overview_match)
        median_rent = clean_field(median_rent_match)
        demographics = clean_field(demographics_match)
        housing_stock = clean_field(housing_stock_match)
        transit = clean_field(transit_match)
        amenities = clean_field(amenities_match)
        schools = clean_field(schools_match)
        vibe = clean_field(vibe_match)
        
        if not overview:
            return None
            
        # Extract commute time if present
        commute_time = None
        if transit:
            commute_match = re.search(r'Commute to Midtown:\s*(\d+[–-]\d+)\s*minutes?', transit, re.IGNORECASE)
            if commute_match:
                commute_time = commute_match.group(1)
        
        # Determine borough from context (this will need manual verification)
        borough = self._guess_borough(name)
        
        return {
            'name': name,
            'borough': borough,
            'overview': overview,
            'median_rent': median_rent,
            'demographics': demographics,
            'housing_stock': housing_stock,
            'transit': transit,
            'commute_time': commute_time,
            'amenities': amenities,
            'schools': schools,
            'vibe': vibe,
        }
    
    def _guess_borough(self, name: str) -> str:
        """Guess borough based on neighborhood name (requires manual verification)"""
        # Manhattan neighborhoods
        manhattan = [
            'Upper West Side', 'Upper East Side', 'Chelsea', 'Tribeca', 
            'Financial District', 'Midtown', 'Hell\'s Kitchen', 'East Village',
            'West Village', 'Greenwich Village', 'SoHo', 'NoHo', 'Harlem',
            'Washington Heights', 'Inwood', 'Murray Hill', 'Gramercy', 'Flatiron'
        ]
        
        # Brooklyn neighborhoods
        brooklyn = [
            'Williamsburg', 'DUMBO', 'Brooklyn Heights', 'Park Slope',
            'Carroll Gardens', 'Cobble Hill', 'Boerum Hill', 'Fort Greene',
            'Clinton Hill', 'Prospect Heights', 'Greenpoint', 'Bushwick',
            'Bed-Stuy', 'Bedford-Stuyvesant', 'Crown Heights', 'Sunset Park'
        ]
        
        # Queens neighborhoods
        queens = [
            'Long Island City', 'Astoria', 'Forest Hills', 'Flushing',
            'Jackson Heights', 'Sunnyside', 'Ridgewood', 'Woodside',
            'Elmhurst', 'Rego Park', 'Kew Gardens', 'LIC'
        ]
        
        if name in manhattan:
            return 'Manhattan'
        elif name in brooklyn:
            return 'Brooklyn'
        elif name in queens:
            return 'Queens'
        else:
            return 'Unknown'
    
    def parse_file(self, filepath: Path) -> List[Dict]:
        """Parse all neighborhoods from a file"""
        content = filepath.read_text(encoding='utf-8')
        neighborhoods = []
        
        # Split by neighborhood headers (##)
        sections = re.split(r'\n##\s+', content)
        
        for section in sections[1:]:  # Skip first section (intro)
            # Extract neighborhood name
            lines = section.split('\n')
            name = lines[0].strip()
            
            # Skip if this is a section header (like "I. Manhattan Neighborhoods")
            if re.match(r'^[IVX]+\.', name) or 'Neighborhoods' in name or 'Topic' in name:
                continue
            
            neighborhood = self.parse_neighborhood_section(section, name)
            if neighborhood:
                neighborhoods.append(neighborhood)
        
        return neighborhoods
    
    def parse_all_files(self) -> List[Dict]:
        """Parse all cleaned content files"""
        # Find neighborhood profile files (Topic 6)
        neighborhood_files = [
            'cleaned_pasted_content_2.txt',
            'cleaned_pasted_content_3.txt',
            'cleaned_pasted_content_8.txt',
            'cleaned_pasted_content_11.txt',
        ]
        
        all_neighborhoods = []
        
        for filename in neighborhood_files:
            filepath = self.cleaned_content_dir / filename
            if filepath.exists():
                print(f"Parsing: {filename}")
                neighborhoods = self.parse_file(filepath)
                all_neighborhoods.extend(neighborhoods)
                print(f"  Found {len(neighborhoods)} neighborhoods")
        
        # Deduplicate by name
        seen = set()
        unique_neighborhoods = []
        for n in all_neighborhoods:
            if n['name'] not in seen:
                seen.add(n['name'])
                unique_neighborhoods.append(n)
        
        return unique_neighborhoods
    
    def generate_sql(self, neighborhoods: List[Dict]) -> str:
        """Generate SQL UPDATE statements for existing neighborhoods"""
        sql_statements = []
        
        sql_statements.append("-- Update neighborhood descriptions with Gemini content")
        sql_statements.append("-- Generated from cleaned, compliance-audited content")
        sql_statements.append("-- Schema: description (text), features (JSON), demographics (JSON), transit (JSON)")
        sql_statements.append("")
        
        for n in neighborhoods:
            # Escape single quotes for SQL
            def escape_sql(text):
                if text is None:
                    return 'NULL'
                return "'" + text.replace("'", "''") + "'"
            
            # Build features JSON (housing, vibe, commute)
            features = {}
            if n['housing_stock']:
                features['housing'] = n['housing_stock']
            if n['vibe']:
                features['vibe'] = n['vibe']
            if n['commute_time']:
                features['commuteTime'] = n['commute_time']
            if n['amenities']:
                features['amenities'] = n['amenities']
            
            features_json = json.dumps(features) if features else None
            
            # Build demographics JSON
            demographics_json = None
            if n['demographics']:
                demographics_json = json.dumps({'description': n['demographics']})
            
            # Build transit JSON
            transit_json = None
            if n['transit']:
                transit_json = json.dumps({'description': n['transit'], 'commuteTime': n['commute_time']})
            
            # Build schools JSON (if available)
            schools_json = None
            if n['schools']:
                schools_json = json.dumps([{'description': n['schools']}])
            
            sql = f"""
UPDATE neighborhoods SET
    description = {escape_sql(n['overview'])},
    features = {escape_sql(features_json)},
    demographics = {escape_sql(demographics_json)},
    transit = {escape_sql(transit_json)},
    schools = {escape_sql(schools_json)}
WHERE name = {escape_sql(n['name'])};
"""
            sql_statements.append(sql.strip())
        
        return "\n\n".join(sql_statements)
    
    def generate_report(self, neighborhoods: List[Dict]) -> str:
        """Generate parsing report"""
        report = []
        report.append("=" * 80)
        report.append("NEIGHBORHOOD PARSING REPORT")
        report.append("=" * 80)
        report.append(f"\nTotal Neighborhoods Parsed: {len(neighborhoods)}")
        report.append("")
        
        # Group by borough
        by_borough = {}
        for n in neighborhoods:
            borough = n['borough']
            if borough not in by_borough:
                by_borough[borough] = []
            by_borough[borough].append(n)
        
        report.append("BY BOROUGH:")
        report.append("-" * 80)
        for borough, hoods in sorted(by_borough.items()):
            report.append(f"\n{borough}: {len(hoods)} neighborhoods")
            for hood in hoods:
                completeness = sum([
                    bool(hood['overview']),
                    bool(hood['housing_stock']),
                    bool(hood['transit']),
                    bool(hood['amenities']),
                    bool(hood['schools']),
                    bool(hood['vibe']),
                ])
                report.append(f"  • {hood['name']} ({completeness}/6 fields)")
        
        report.append("\n" + "=" * 80)
        report.append("SAMPLE NEIGHBORHOOD:")
        report.append("=" * 80)
        if neighborhoods:
            sample = neighborhoods[0]
            for key, value in sample.items():
                if value:
                    display_value = value[:100] + "..." if len(str(value)) > 100 else value
                    report.append(f"{key}: {display_value}")
        
        report.append("\n" + "=" * 80)
        report.append("✅ PARSING COMPLETE")
        report.append("=" * 80)
        
        return "\n".join(report)


def main():
    cleaned_content_dir = Path('/home/ubuntu/property-showcase/cleaned-content')
    output_dir = Path('/home/ubuntu/property-showcase/neighborhood-data')
    output_dir.mkdir(exist_ok=True)
    
    parser = NeighborhoodParser(cleaned_content_dir)
    neighborhoods = parser.parse_all_files()
    
    # Generate outputs
    report = parser.generate_report(neighborhoods)
    sql = parser.generate_sql(neighborhoods)
    
    # Save files
    report_path = output_dir / 'parsing-report.txt'
    report_path.write_text(report, encoding='utf-8')
    
    sql_path = output_dir / 'update-neighborhoods.sql'
    sql_path.write_text(sql, encoding='utf-8')
    
    json_path = output_dir / 'neighborhoods.json'
    json_path.write_text(json.dumps(neighborhoods, indent=2), encoding='utf-8')
    
    print("\n" + "=" * 80)
    print("NEIGHBORHOOD PARSING COMPLETE")
    print("=" * 80)
    print(f"Neighborhoods Parsed: {len(neighborhoods)}")
    print(f"\nReport saved to: {report_path}")
    print(f"SQL saved to: {sql_path}")
    print(f"JSON saved to: {json_path}")
    print("=" * 80)
    
    print("\n" + report)


if __name__ == '__main__':
    main()
