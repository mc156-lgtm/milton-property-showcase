#!/usr/bin/env python3
"""
Simple script to update neighborhoods using generated SQL
Executes the SQL file via mysql command
"""

import subprocess
import json
import os
from pathlib import Path

# Load neighborhood data to show progress
neighborhoods_file = Path('/home/ubuntu/property-showcase/neighborhood-data/neighborhoods.json')
neighborhoods = json.loads(neighborhoods_file.read_text())

print("=" * 80)
print("UPDATING NEIGHBORHOODS WITH GEMINI CONTENT")
print("=" * 80)
print(f"\nTotal neighborhoods to update: {len(neighborhoods)}")
print("")

# Get database URL from environment
database_url = os.getenv('DATABASE_URL')
if not database_url:
    print("❌ DATABASE_URL not found in environment")
    exit(1)

# Parse database URL
# Format: mysql://user:pass@host:port/database
import re
match = re.match(r'mysql://([^:]+):([^@]+)@([^:]+):(\d+)/(.+)', database_url)
if not match:
    print(f"❌ Could not parse DATABASE_URL: {database_url}")
    exit(1)

user, password, host, port, database = match.groups()

print(f"Database: {database} on {host}:{port}")
print("")

# Read SQL file
sql_file = Path('/home/ubuntu/property-showcase/neighborhood-data/update-neighborhoods.sql')
sql_content = sql_file.read_text()

# Count UPDATE statements
update_count = sql_content.count('UPDATE neighborhoods')
print(f"SQL file contains {update_count} UPDATE statements")
print("")

# Execute SQL via mysql command
print("Executing SQL updates...")
print("-" * 80)

try:
    # Write SQL to temporary file
    temp_sql = Path('/tmp/update-neighborhoods.sql')
    temp_sql.write_text(sql_content)
    
    # Execute via mysql command
    cmd = [
        'mysql',
        f'--host={host}',
        f'--port={port}',
        f'--user={user}',
        f'--password={password}',
        database,
        '-e',
        f'source {temp_sql}'
    ]
    
    result = subprocess.run(
        cmd,
        capture_output=True,
        text=True,
        timeout=60
    )
    
    if result.returncode == 0:
        print("✅ SQL executed successfully")
        if result.stdout:
            print(result.stdout)
    else:
        print(f"❌ SQL execution failed with return code {result.returncode}")
        if result.stderr:
            print("Error output:")
            print(result.stderr)
        exit(1)
        
except subprocess.TimeoutExpired:
    print("❌ SQL execution timed out after 60 seconds")
    exit(1)
except Exception as e:
    print(f"❌ Error executing SQL: {e}")
    exit(1)

print("")
print("=" * 80)
print("UPDATE COMPLETE")
print("=" * 80)
print(f"✅ {update_count} neighborhoods updated")
print("=" * 80)
