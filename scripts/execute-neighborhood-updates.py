#!/usr/bin/env python3
"""
Execute neighborhood database updates
Reads the generated SQL and executes each UPDATE statement
"""

import json
from pathlib import Path

# Load neighborhoods data
neighborhoods_file = Path('/home/ubuntu/property-showcase/neighborhood-data/neighborhoods.json')
neighborhoods = json.loads(neighborhoods_file.read_text())

print("=" * 80)
print("EXECUTING NEIGHBORHOOD DATABASE UPDATES")
print("=" * 80)
print(f"\nTotal neighborhoods to update: {len(neighborhoods)}")
print("")

# Generate individual UPDATE statements
for hood in neighborhoods:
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
        
        # Print SQL for manual execution
        print(f"-- {hood['name']} ({hood['borough']})")
        print(sql)
        print("")

print("=" * 80)
print("SQL STATEMENTS GENERATED")
print("=" * 80)
print(f"Total: {len(neighborhoods)} UPDATE statements")
print("")
print("Copy and paste these SQL statements into the webdev_execute_sql tool")
print("or execute via database management interface")
print("=" * 80)
