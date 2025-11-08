#!/usr/bin/env python3
"""
Execute neighborhood updates in batches using webdev_execute_sql
This script generates individual UPDATE statements that can be executed
"""

import json
from pathlib import Path

# Load neighborhoods data
neighborhoods_file = Path('/home/ubuntu/property-showcase/neighborhood-data/neighborhoods.json')
neighborhoods = json.loads(neighborhoods_file.read_text())

print(f"Loaded {len(neighborhoods)} neighborhoods")
print("\nExecuting updates in batches of 5...")
print("=" * 80)

# Process in batches of 5
batch_size = 5
for i in range(0, len(neighborhoods), batch_size):
    batch = neighborhoods[i:i+batch_size]
    batch_num = (i // batch_size) + 1
    
    print(f"\n### BATCH {batch_num} ({len(batch)} neighborhoods) ###\n")
    
    for hood in batch:
        # Build features JSON
        features = {}
        if hood.get('housing_stock'):
            features['housing'] = hood['housing_stock']
        if hood.get('vibe'):
            features['vibe'] = hood['vibe']
        if hood.get('commute_time'):
            features['commuteTime'] = hood['commute_time']
        if hood.get('amenities'):
            features['amenities'] = hood['amenities']
        
        features_json = json.dumps(features) if features else None
        
        # Build demographics JSON
        demographics_json = None
        if hood.get('demographics'):
            demographics_json = json.dumps({'description': hood['demographics']})
        
        # Build transit JSON
        transit_json = None
        if hood.get('transit'):
            transit_json = json.dumps({
                'description': hood['transit'],
                'commuteTime': hood.get('commute_time')
            })
        
        # Build schools JSON
        schools_json = None
        if hood.get('schools'):
            schools_json = json.dumps([{'description': hood['schools']}])
        
        # Escape single quotes for SQL
        def escape_sql(text):
            if text is None:
                return 'NULL'
            return "'" + text.replace("'", "''").replace('\\', '\\\\') + "'"
        
        # Build UPDATE statement
        sql_parts = []
        if hood.get('overview'):
            sql_parts.append(f"description = {escape_sql(hood['overview'])}")
        if features_json:
            sql_parts.append(f"features = {escape_sql(features_json)}")
        if demographics_json:
            sql_parts.append(f"demographics = {escape_sql(demographics_json)}")
        if transit_json:
            sql_parts.append(f"transit = {escape_sql(transit_json)}")
        if schools_json:
            sql_parts.append(f"schools = {escape_sql(schools_json)}")
        
        if sql_parts:
            sql = f"UPDATE neighborhoods SET {', '.join(sql_parts)} WHERE name = {escape_sql(hood['name'])}"
            print(f"-- {hood['name']}")
            print(sql)
            print("")

print("\n" + "=" * 80)
print(f"Generated {len(neighborhoods)} UPDATE statements in {(len(neighborhoods) + batch_size - 1) // batch_size} batches")
print("=" * 80)
