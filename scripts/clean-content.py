#!/usr/bin/env python3
"""
Content Cleaning Script for Fair Housing Compliance

This script automatically removes or replaces discriminatory and problematic
language from Gemini-generated content to ensure compliance with Fair Housing Laws.

Based on NYS Housing Anti-Discrimination Disclosure (DOS-2156)
"""

import re
import json
from pathlib import Path
from typing import Dict, List, Tuple

# Replacement Rules - Convert problematic language to compliant alternatives
REPLACEMENT_RULES = [
    # AGE DISCRIMINATION - Remove completely
    (r'\b(young professionals?|young people)\b', ''),
    (r'\bseniors?\b', 'residents'),
    (r'\bretirees?\b', 'residents'),
    (r'\belderly\b', 'residents'),
    (r'\bmature (individuals?|tenants?|residents?)\b', 'residents'),
    (r',\s*affluent,\s*and heavily populated by\s+and artists', ', affluent, with a mix of residents and artists'),
    
    # FAMILIAL STATUS - Remove or neutralize
    (r'\bperfect for families\b', 'residential neighborhood'),
    (r'\bgreat for families\b', 'residential area'),
    (r'\bfamily-friendly\b', 'residential'),
    (r'\bideal for singles?\b', 'residential'),
    (r'\bperfect for couples?\b', 'residential'),
    (r'\badults? only\b', ''),
    (r'\bno children\b', ''),
    
    # STEERING LANGUAGE - Replace with objective terms
    (r'\bquiet,?\s*', ''),  # Remove "quiet" entirely
    (r'\bpeaceful,?\s*', ''),
    (r'\bserene,?\s*', ''),
    (r'\btranquil,?\s*', ''),
    
    # Replace subjective "vibe" descriptions
    (r'\bquiet and\b', ''),
    (r'\bpeaceful and\b', ''),
    (r'\bserene and\b', ''),
    
    # LUXURY/EXCLUSIVE language - tone down
    (r'\bexclusive,?\s*', ''),
    (r'\bprestigious,?\s*', 'established'),
    (r'\belite,?\s*', ''),
    (r'\bupscale,?\s*', 'well-maintained'),
    
    # TRADITIONAL/CONSERVATIVE - Remove political/cultural coding
    (r'\btraditional,?\s*', 'established'),
    (r'\bconservative,?\s*', ''),
    (r'\bliberal,?\s*', ''),
    
    # DIVERSE/VIBRANT - Can imply racial steering
    (r'\bvibrant,?\s*', ''),
    (r'\bdiverse,?\s*', ''),
    (r'\bmulticultural,?\s*', ''),
    
    # CHANGING/GENTRIFYING - Blockbusting language
    (r'\bchanging,?\s*', ''),
    (r'\btransitioning,?\s*', ''),
    (r'\bup-and-coming,?\s*', 'developing'),
    (r'\bgentrifying,?\s*', 'developing'),
    
    # Clean up multiple spaces and commas
    (r'\s+', ' '),
    (r',\s*,', ','),
    (r',\s*\.', '.'),
    (r'\s+\.', '.'),
    (r'\s+,', ','),
]

# Phrases to remove entirely (demographic descriptions with protected classes)
REMOVE_PHRASES = [
    r'high percentage of young professionals',
    r'mix of long-term residents and young professionals',
    r'heavily populated by young professionals and artists',
    r'Young professionals and high-income earners',
    r'rapidly growing young professional population',
]


class ContentCleaner:
    def __init__(self, input_dir: Path, output_dir: Path):
        self.input_dir = input_dir
        self.output_dir = output_dir
        self.output_dir.mkdir(exist_ok=True)
        self.changes_log = []
        
    def clean_text(self, text: str, filename: str) -> Tuple[str, List[Dict]]:
        """Clean text by removing/replacing problematic language"""
        original_text = text
        changes = []
        
        # First, remove complete phrases
        for phrase_pattern in REMOVE_PHRASES:
            matches = list(re.finditer(phrase_pattern, text, re.IGNORECASE))
            for match in matches:
                changes.append({
                    'file': filename,
                    'type': 'PHRASE_REMOVED',
                    'original': match.group(0),
                    'replacement': '[removed for compliance]',
                    'line': original_text[:match.start()].count('\n') + 1
                })
            text = re.sub(phrase_pattern, '', text, flags=re.IGNORECASE)
        
        # Apply replacement rules (but preserve newlines)
        for pattern, replacement in REPLACEMENT_RULES:
            # Skip the generic whitespace rules - we'll handle those separately
            if pattern in [r'\s+', r'\n']:
                continue
                
            matches = list(re.finditer(pattern, text, re.IGNORECASE))
            if matches:
                for match in matches:
                    changes.append({
                        'file': filename,
                        'type': 'REPLACED',
                        'original': match.group(0),
                        'replacement': replacement if replacement else '[removed]',
                        'line': original_text[:match.start()].count('\n') + 1
                    })
                text = re.sub(pattern, replacement, text, flags=re.IGNORECASE)
        
        # Clean up formatting issues (but preserve line breaks)
        text = re.sub(r'[ \t]+', ' ', text)  # Multiple spaces/tabs on same line
        text = re.sub(r' \n', '\n', text)  # Space before newline
        text = re.sub(r'\n ', '\n', text)  # Space after newline
        text = re.sub(r'\s*,\s*,\s*', ', ', text)  # Multiple commas
        text = re.sub(r'\s*\.\s*\.', '.', text)  # Multiple periods
        text = re.sub(r' +([.,;:])', r'\1', text)  # Space before punctuation
        text = re.sub(r'([.,;:])\s*([.,;:])', r'\1', text)  # Multiple punctuation
        text = re.sub(r'\n\n\n+', '\n\n', text)  # Multiple blank lines
        
        # Fix common grammar issues from removals
        text = re.sub(r',\s*and\s*,', ' and', text)
        text = re.sub(r'\s+and\s+and\s+', ' and ', text)
        text = re.sub(r',\s*with\s*,', ' with', text)
        text = re.sub(r':\s*,', ':', text)
        
        return text, changes
    
    def clean_file(self, filepath: Path) -> Dict:
        """Clean a single file"""
        filename = filepath.name
        print(f"Cleaning: {filename}")
        
        # Read original content
        original_content = filepath.read_text(encoding='utf-8')
        
        # Clean content
        cleaned_content, changes = self.clean_text(original_content, filename)
        
        # Save cleaned version
        output_path = self.output_dir / f"cleaned_{filename}"
        output_path.write_text(cleaned_content, encoding='utf-8')
        
        return {
            'file': filename,
            'original_size': len(original_content),
            'cleaned_size': len(cleaned_content),
            'changes_count': len(changes),
            'changes': changes,
            'output_path': str(output_path)
        }
    
    def clean_all_files(self) -> Dict:
        """Clean all content files"""
        results = {
            'files_processed': 0,
            'total_changes': 0,
            'files': []
        }
        
        # Find all pasted_content_*.txt files
        content_files = sorted(self.input_dir.glob('pasted_content_*.txt'))
        
        for filepath in content_files:
            file_result = self.clean_file(filepath)
            results['files'].append(file_result)
            results['files_processed'] += 1
            results['total_changes'] += file_result['changes_count']
            self.changes_log.extend(file_result['changes'])
        
        return results
    
    def generate_report(self, results: Dict) -> str:
        """Generate cleaning report"""
        report = []
        report.append("=" * 80)
        report.append("CONTENT CLEANING REPORT")
        report.append("Fair Housing Compliance - Discriminatory Language Removal")
        report.append("=" * 80)
        report.append("")
        report.append(f"Files Processed: {results['files_processed']}")
        report.append(f"Total Changes Made: {results['total_changes']}")
        report.append("")
        
        # Group changes by type
        changes_by_type = {}
        for change in self.changes_log:
            change_type = change['type']
            if change_type not in changes_by_type:
                changes_by_type[change_type] = []
            changes_by_type[change_type].append(change)
        
        report.append("CHANGES BY TYPE:")
        report.append("-" * 80)
        for change_type, changes in changes_by_type.items():
            report.append(f"\n{change_type}: {len(changes)} changes")
            
            # Show unique replacements
            unique_replacements = {}
            for change in changes:
                key = (change['original'], change['replacement'])
                if key not in unique_replacements:
                    unique_replacements[key] = 0
                unique_replacements[key] += 1
            
            for (original, replacement), count in sorted(unique_replacements.items(), key=lambda x: -x[1])[:10]:
                report.append(f"  '{original}' → '{replacement}' ({count}x)")
        
        report.append("\n" + "=" * 80)
        report.append("DETAILED FILE RESULTS:")
        report.append("=" * 80)
        
        for file_result in results['files']:
            report.append(f"\n📄 {file_result['file']}")
            report.append(f"   Original size: {file_result['original_size']:,} bytes")
            report.append(f"   Cleaned size: {file_result['cleaned_size']:,} bytes")
            report.append(f"   Changes made: {file_result['changes_count']}")
            report.append(f"   Output: {file_result['output_path']}")
        
        report.append("\n" + "=" * 80)
        report.append("✅ CONTENT CLEANING COMPLETE")
        report.append("All cleaned files saved to: " + str(self.output_dir))
        report.append("=" * 80)
        
        return "\n".join(report)


def main():
    input_dir = Path('/home/ubuntu/upload')
    output_dir = Path('/home/ubuntu/property-showcase/cleaned-content')
    
    cleaner = ContentCleaner(input_dir, output_dir)
    results = cleaner.clean_all_files()
    
    report = cleaner.generate_report(results)
    
    # Save report
    report_path = output_dir / 'cleaning-report.txt'
    report_path.write_text(report, encoding='utf-8')
    
    # Save JSON results
    json_path = output_dir / 'cleaning-results.json'
    json_path.write_text(json.dumps(results, indent=2), encoding='utf-8')
    
    # Save changes log
    changes_path = output_dir / 'changes-log.json'
    changes_path.write_text(json.dumps(cleaner.changes_log, indent=2), encoding='utf-8')
    
    print("\n" + "=" * 80)
    print("CONTENT CLEANING COMPLETE")
    print("=" * 80)
    print(f"Files Processed: {results['files_processed']}")
    print(f"Total Changes: {results['total_changes']}")
    print(f"\nCleaned files saved to: {output_dir}")
    print(f"Report saved to: {report_path}")
    print(f"Changes log saved to: {changes_path}")
    print("=" * 80)
    
    print("\n" + report)


if __name__ == '__main__':
    main()
