#!/usr/bin/env python3
"""
Compliance Audit Script for Gemini-Generated Real Estate Content

This script scans all Gemini content for potential fair housing violations,
discriminatory language, and NYC/NYS real estate advertising compliance issues.

Based on:
- Fair Housing Act (Federal)
- New York State Human Rights Law
- NYC Real Estate Advertising Requirements
- FARE Act (Effective June 11, 2025)
"""

import re
import json
from pathlib import Path
from typing import List, Dict, Tuple

# Fair Housing Protected Classes
PROTECTED_CLASSES = [
    'race', 'color', 'religion', 'national origin', 'sex', 'gender',
    'familial status', 'disability', 'age', 'marital status',
    'sexual orientation', 'gender identity', 'military status',
    'children', 'family', 'families', 'kids'
]

# Discriminatory Keywords (case-insensitive patterns)
DISCRIMINATORY_PATTERNS = [
    # Familial status discrimination
    r'\b(no\s+children|no\s+kids|adults?\s+only|mature\s+tenants?)\b',
    r'\b(perfect\s+for\s+singles?|ideal\s+for\s+couples?)\b',
    r'\b(family-friendly|great\s+for\s+families)\b',  # Can imply discrimination
    
    # Age discrimination
    r'\b(young\s+professionals?|mature\s+individuals?|retirees?)\b',
    r'\b(perfect\s+for\s+seniors?|ideal\s+for\s+young\s+people)\b',
    
    # Gender/sex discrimination
    r'\b(female\s+only|male\s+only|women\s+only|men\s+only)\b',
    r'\b(perfect\s+for\s+women|ideal\s+for\s+men)\b',
    
    # Disability discrimination
    r'\b(no\s+wheelchairs?|must\s+be\s+able\s+to\s+climb\s+stairs)\b',
    r'\b(physically\s+fit|able-bodied)\b',
    
    # Religious discrimination
    r'\b(christian\s+household|muslim\s+family|jewish\s+community)\b',
    
    # National origin discrimination
    r'\b(american\s+only|no\s+foreigners?|english\s+speakers?\s+only)\b',
    
    # Steering language (directing to specific neighborhoods)
    r'\b(ethnic\s+enclave|cultural\s+community|immigrant\s+neighborhood)\b',
]

# Subjective/Preference Language (potentially problematic)
SUBJECTIVE_PATTERNS = [
    r'\b(exclusive|prestigious|upscale|elite)\b',
    r'\b(quiet|peaceful|safe)\b',  # Can imply racial steering
    r'\b(changing|up-and-coming|gentrifying)\b',  # Potentially discriminatory
    r'\b(traditional|conservative|liberal)\b',
]

# Required Disclaimers
REQUIRED_DISCLAIMERS = {
    'fair_housing': ['fair housing', 'equal housing opportunity', 'discrimination'],
    'fare_act': ['fare act', 'broker fee', 'landlord pays'],
}


class ComplianceAuditor:
    def __init__(self, content_dir: Path):
        self.content_dir = content_dir
        self.violations = []
        self.warnings = []
        self.info = []
        
    def audit_file(self, filepath: Path) -> Dict:
        """Audit a single content file for compliance issues"""
        content = filepath.read_text(encoding='utf-8')
        filename = filepath.name
        
        file_violations = []
        file_warnings = []
        file_info = []
        
        # Check for discriminatory language
        for pattern in DISCRIMINATORY_PATTERNS:
            matches = re.finditer(pattern, content, re.IGNORECASE)
            for match in matches:
                line_num = content[:match.start()].count('\n') + 1
                file_violations.append({
                    'file': filename,
                    'line': line_num,
                    'type': 'DISCRIMINATORY_LANGUAGE',
                    'severity': 'HIGH',
                    'text': match.group(0),
                    'context': self._get_context(content, match.start(), match.end()),
                    'recommendation': 'Remove discriminatory language that references protected classes'
                })
        
        # Check for subjective language
        for pattern in SUBJECTIVE_PATTERNS:
            matches = re.finditer(pattern, content, re.IGNORECASE)
            for match in matches:
                line_num = content[:match.start()].count('\n') + 1
                file_warnings.append({
                    'file': filename,
                    'line': line_num,
                    'type': 'SUBJECTIVE_LANGUAGE',
                    'severity': 'MEDIUM',
                    'text': match.group(0),
                    'context': self._get_context(content, match.start(), match.end()),
                    'recommendation': 'Review subjective language for potential steering implications'
                })
        
        # Check for protected class references
        for protected_class in PROTECTED_CLASSES:
            pattern = r'\b' + re.escape(protected_class) + r'\b'
            matches = re.finditer(pattern, content, re.IGNORECASE)
            for match in matches:
                line_num = content[:match.start()].count('\n') + 1
                file_info.append({
                    'file': filename,
                    'line': line_num,
                    'type': 'PROTECTED_CLASS_REFERENCE',
                    'severity': 'INFO',
                    'text': match.group(0),
                    'context': self._get_context(content, match.start(), match.end()),
                    'recommendation': 'Verify this reference is in legal/educational context only'
                })
        
        return {
            'file': filename,
            'violations': file_violations,
            'warnings': file_warnings,
            'info': file_info,
            'total_issues': len(file_violations) + len(file_warnings)
        }
    
    def _get_context(self, content: str, start: int, end: int, window: int = 100) -> str:
        """Get surrounding context for a match"""
        context_start = max(0, start - window)
        context_end = min(len(content), end + window)
        context = content[context_start:context_end]
        
        # Highlight the match
        match_start = start - context_start
        match_end = end - context_start
        highlighted = (
            context[:match_start] + 
            '>>>' + content[start:end] + '<<<' + 
            context[match_end:]
        )
        
        return highlighted.replace('\n', ' ').strip()
    
    def audit_all_files(self) -> Dict:
        """Audit all content files in the directory"""
        results = {
            'files_scanned': 0,
            'total_violations': 0,
            'total_warnings': 0,
            'total_info': 0,
            'files': []
        }
        
        # Find all pasted_content_*.txt files
        content_files = sorted(self.content_dir.glob('pasted_content_*.txt'))
        
        for filepath in content_files:
            print(f"Auditing: {filepath.name}")
            file_result = self.audit_file(filepath)
            results['files'].append(file_result)
            results['files_scanned'] += 1
            results['total_violations'] += len(file_result['violations'])
            results['total_warnings'] += len(file_result['warnings'])
            results['total_info'] += len(file_result['info'])
        
        return results
    
    def generate_report(self, results: Dict) -> str:
        """Generate a human-readable compliance audit report"""
        report = []
        report.append("=" * 80)
        report.append("COMPLIANCE AUDIT REPORT - GEMINI CONTENT")
        report.append("=" * 80)
        report.append("")
        report.append(f"Files Scanned: {results['files_scanned']}")
        report.append(f"Total Violations (HIGH): {results['total_violations']}")
        report.append(f"Total Warnings (MEDIUM): {results['total_warnings']}")
        report.append(f"Total Info (LOW): {results['total_info']}")
        report.append("")
        
        if results['total_violations'] == 0:
            report.append("✅ NO HIGH-SEVERITY VIOLATIONS FOUND")
        else:
            report.append("❌ HIGH-SEVERITY VIOLATIONS DETECTED - MUST FIX BEFORE PUBLISHING")
        
        report.append("")
        report.append("=" * 80)
        report.append("")
        
        # Group by severity
        for file_result in results['files']:
            if file_result['total_issues'] == 0:
                continue
                
            report.append(f"\n📄 FILE: {file_result['file']}")
            report.append("-" * 80)
            
            # Violations (HIGH)
            if file_result['violations']:
                report.append(f"\n🚨 VIOLATIONS ({len(file_result['violations'])})")
                for v in file_result['violations']:
                    report.append(f"\n  Line {v['line']}: {v['type']}")
                    report.append(f"  Found: '{v['text']}'")
                    report.append(f"  Context: {v['context'][:200]}...")
                    report.append(f"  ⚠️  {v['recommendation']}")
            
            # Warnings (MEDIUM)
            if file_result['warnings']:
                report.append(f"\n⚠️  WARNINGS ({len(file_result['warnings'])})")
                for w in file_result['warnings']:
                    report.append(f"\n  Line {w['line']}: {w['type']}")
                    report.append(f"  Found: '{w['text']}'")
                    report.append(f"  Context: {w['context'][:200]}...")
                    report.append(f"  💡 {w['recommendation']}")
            
            report.append("")
        
        # Info items summary
        if results['total_info'] > 0:
            report.append("\n" + "=" * 80)
            report.append(f"ℹ️  INFORMATIONAL ITEMS ({results['total_info']})")
            report.append("=" * 80)
            report.append("\nProtected class references found. These are acceptable if used in:")
            report.append("  • Legal disclaimers (Fair Housing Act, FARE Act)")
            report.append("  • Educational content (explaining laws and regulations)")
            report.append("  • Statistical/demographic data (market analysis)")
            report.append("\nReview context to ensure compliance.")
        
        report.append("\n" + "=" * 80)
        report.append("END OF REPORT")
        report.append("=" * 80)
        
        return "\n".join(report)


def main():
    # Set up paths
    upload_dir = Path('/home/ubuntu/upload')
    output_dir = Path('/home/ubuntu/property-showcase/compliance-audit')
    output_dir.mkdir(exist_ok=True)
    
    # Run audit
    auditor = ComplianceAuditor(upload_dir)
    results = auditor.audit_all_files()
    
    # Generate report
    report = auditor.generate_report(results)
    
    # Save report
    report_path = output_dir / 'compliance-audit-report.txt'
    report_path.write_text(report, encoding='utf-8')
    
    # Save JSON results
    json_path = output_dir / 'compliance-audit-results.json'
    json_path.write_text(json.dumps(results, indent=2), encoding='utf-8')
    
    # Print summary
    print("\n" + "=" * 80)
    print("COMPLIANCE AUDIT COMPLETE")
    print("=" * 80)
    print(f"Files Scanned: {results['files_scanned']}")
    print(f"Violations (HIGH): {results['total_violations']}")
    print(f"Warnings (MEDIUM): {results['total_warnings']}")
    print(f"Info (LOW): {results['total_info']}")
    print(f"\nReport saved to: {report_path}")
    print(f"JSON results saved to: {json_path}")
    print("=" * 80)
    
    # Print report to console
    print("\n" + report)


if __name__ == '__main__':
    main()
