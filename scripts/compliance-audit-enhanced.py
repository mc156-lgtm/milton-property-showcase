#!/usr/bin/env python3
"""
Enhanced Compliance Audit Script for Real Estate Content

Based on NYS Housing and Anti-Discrimination Disclosure Form (DOS-2156)
and Federal/State/Local Fair Housing Laws

This script identifies:
1. Direct discrimination language
2. Steering language (guiding toward/away from neighborhoods)
3. Blockbusting language (property values, crime, schools)
4. Protected characteristic references
5. Subjective/coded language that could constitute discrimination
"""

import re
import json
from pathlib import Path
from typing import List, Dict

# Protected Characteristics (NYS DOS-2156)
PROTECTED_CLASSES = {
    'race': r'\b(race|racial|caucasian|white|black|african|asian|hispanic|latino)\b',
    'creed': r'\b(creed|religion|religious|christian|jewish|muslim|hindu|buddhist)\b',
    'color': r'\b(color|skin\s+color)\b',
    'national_origin': r'\b(national\s+origin|nationality|immigrant|foreign|american\s+only)\b',
    'sexual_orientation': r'\b(sexual\s+orientation|gay|lesbian|lgbtq|straight)\b',
    'gender_identity': r'\b(gender\s+identity|transgender|cisgender)\b',
    'military_status': r'\b(military|veteran|active\s+duty|service\s+member)\b',
    'sex': r'\b(sex|male|female|men|women|gender)\b',
    'age': r'\b(age|young|old|elderly|senior|mature|retiree)\b',
    'disability': r'\b(disability|disabled|handicap|wheelchair|able-bodied|physically\s+fit)\b',
    'marital_status': r'\b(marital\s+status|married|single|divorced|widowed)\b',
    'lawful_source_of_income': r'\b(source\s+of\s+income|section\s+8|voucher|welfare|public\s+assistance)\b',
    'familial_status': r'\b(family|families|children|kids|child|adults?\s+only|no\s+children)\b',
}

# STEERING Language - guiding toward/away from neighborhoods based on protected characteristics
STEERING_PATTERNS = [
    # Coded racial language
    r'\b(safe|unsafe|dangerous|high\s+crime|low\s+crime)\b',
    r'\b(quiet|peaceful|tranquil|serene)\b',  # Often code for "no minorities"
    r'\b(vibrant|diverse|multicultural|ethnic)\b',  # Can imply steering
    r'\b(changing|transitioning|up-and-coming|gentrifying)\b',
    r'\b(traditional|established|conservative|liberal)\b',
    r'\b(exclusive|prestigious|elite|upscale|luxury)\b',
    
    # School quality references (blockbusting)
    r'\b(good\s+schools|bad\s+schools|school\s+quality|declining\s+schools)\b',
    r'\b(highly\s+rated\s+schools|top\s+schools)\b',
    
    # Property value language (blockbusting)
    r'\b(property\s+values?\s+(rising|falling|declining|increasing))\b',
    r'\b(investment\s+opportunity|values?\s+will\s+(rise|fall))\b',
    
    # Crime references (blockbusting)
    r'\b(crime\s+rate|crime\s+statistics|increasing\s+crime|decreasing\s+crime)\b',
    
    # Demographic change (blockbusting)
    r'\b(demographic\s+change|population\s+shift|neighborhood\s+composition)\b',
]

# FAMILIAL STATUS Discrimination
FAMILIAL_STATUS_PATTERNS = [
    r'\b(no\s+children|no\s+kids|adults?\s+only)\b',
    r'\b(perfect\s+for\s+families|great\s+for\s+families|family-friendly)\b',
    r'\b(ideal\s+for\s+singles?|perfect\s+for\s+couples?)\b',
    r'\b(mature\s+tenants?|mature\s+building)\b',
]

# AGE Discrimination
AGE_PATTERNS = [
    r'\b(young\s+professionals?|young\s+people)\b',
    r'\b(seniors?|retirees?|elderly|mature\s+individuals?)\b',
    r'\b(perfect\s+for\s+young|ideal\s+for\s+seniors?)\b',
    r'\b(age\s+\d+|must\s+be\s+\d+)\b',
]

# DISABILITY Discrimination
DISABILITY_PATTERNS = [
    r'\b(no\s+wheelchairs?|no\s+handicap)\b',
    r'\b(must\s+be\s+able\s+to\s+climb\s+stairs)\b',
    r'\b(physically\s+fit|able-bodied)\b',
    r'\b(no\s+disabilities?)\b',
]

# SOURCE OF INCOME Discrimination
INCOME_PATTERNS = [
    r'\b(no\s+section\s+8|no\s+vouchers?)\b',
    r'\b(no\s+public\s+assistance|no\s+welfare)\b',
    r'\b(cash\s+only|no\s+government\s+assistance)\b',
]

# GENDER/SEX Discrimination
GENDER_PATTERNS = [
    r'\b(female\s+only|male\s+only|women\s+only|men\s+only)\b',
    r'\b(perfect\s+for\s+women|ideal\s+for\s+men)\b',
    r'\b(ladies?\s+only|gentlemen\s+only)\b',
]


class EnhancedComplianceAuditor:
    def __init__(self, content_dir: Path):
        self.content_dir = content_dir
        self.results = {
            'files_scanned': 0,
            'total_violations': 0,
            'total_warnings': 0,
            'total_info': 0,
            'files': []
        }
        
    def audit_file(self, filepath: Path) -> Dict:
        """Audit a single file for all compliance issues"""
        content = filepath.read_text(encoding='utf-8')
        filename = filepath.name
        
        violations = []
        warnings = []
        info = []
        
        # Check for direct discrimination patterns
        violations.extend(self._check_patterns(content, filename, FAMILIAL_STATUS_PATTERNS, 
                                               'FAMILIAL_STATUS_DISCRIMINATION', 'HIGH'))
        violations.extend(self._check_patterns(content, filename, AGE_PATTERNS, 
                                               'AGE_DISCRIMINATION', 'HIGH'))
        violations.extend(self._check_patterns(content, filename, DISABILITY_PATTERNS, 
                                               'DISABILITY_DISCRIMINATION', 'HIGH'))
        violations.extend(self._check_patterns(content, filename, INCOME_PATTERNS, 
                                               'SOURCE_OF_INCOME_DISCRIMINATION', 'HIGH'))
        violations.extend(self._check_patterns(content, filename, GENDER_PATTERNS, 
                                               'GENDER_DISCRIMINATION', 'HIGH'))
        
        # Check for steering/blockbusting language (warnings)
        warnings.extend(self._check_patterns(content, filename, STEERING_PATTERNS, 
                                            'STEERING_BLOCKBUSTING', 'MEDIUM'))
        
        # Check for protected class references (info)
        for class_name, pattern in PROTECTED_CLASSES.items():
            matches = re.finditer(pattern, content, re.IGNORECASE)
            for match in matches:
                line_num = content[:match.start()].count('\n') + 1
                info.append({
                    'file': filename,
                    'line': line_num,
                    'type': f'PROTECTED_CLASS_{class_name.upper()}',
                    'severity': 'INFO',
                    'text': match.group(0),
                    'context': self._get_context(content, match.start(), match.end()),
                    'recommendation': f'Verify "{class_name}" reference is in legal/educational context only'
                })
        
        return {
            'file': filename,
            'violations': violations,
            'warnings': warnings,
            'info': info,
            'total_issues': len(violations) + len(warnings)
        }
    
    def _check_patterns(self, content: str, filename: str, patterns: List[str], 
                       issue_type: str, severity: str) -> List[Dict]:
        """Check content against a list of patterns"""
        issues = []
        for pattern in patterns:
            matches = re.finditer(pattern, content, re.IGNORECASE)
            for match in matches:
                line_num = content[:match.start()].count('\n') + 1
                issues.append({
                    'file': filename,
                    'line': line_num,
                    'type': issue_type,
                    'severity': severity,
                    'text': match.group(0),
                    'context': self._get_context(content, match.start(), match.end()),
                    'recommendation': self._get_recommendation(issue_type)
                })
        return issues
    
    def _get_recommendation(self, issue_type: str) -> str:
        """Get recommendation based on issue type"""
        recommendations = {
            'FAMILIAL_STATUS_DISCRIMINATION': 'Remove language that discriminates based on familial status. Never use "no children", "adults only", or "perfect for families".',
            'AGE_DISCRIMINATION': 'Remove age-related language. Never specify age preferences like "young professionals" or "seniors".',
            'DISABILITY_DISCRIMINATION': 'Remove disability discrimination. Never require physical abilities or exclude wheelchairs.',
            'SOURCE_OF_INCOME_DISCRIMINATION': 'Remove source of income discrimination. Cannot refuse Section 8 or other lawful income sources.',
            'GENDER_DISCRIMINATION': 'Remove gender-specific language. Cannot specify "female only" or "male only".',
            'STEERING_BLOCKBUSTING': 'Remove subjective language that could constitute steering or blockbusting. Avoid terms like "safe", "quiet", "changing", "good schools", "property values".',
        }
        return recommendations.get(issue_type, 'Review for compliance with Fair Housing Laws.')
    
    def _get_context(self, content: str, start: int, end: int, window: int = 100) -> str:
        """Get surrounding context for a match"""
        context_start = max(0, start - window)
        context_end = min(len(content), end + window)
        context = content[context_start:context_end]
        
        match_start = start - context_start
        match_end = end - context_start
        highlighted = (
            context[:match_start] + 
            '>>>' + content[start:end] + '<<<' + 
            context[match_end:]
        )
        
        return highlighted.replace('\n', ' ').strip()
    
    def audit_all_files(self) -> Dict:
        """Audit all content files"""
        content_files = sorted(self.content_dir.glob('pasted_content_*.txt'))
        
        for filepath in content_files:
            print(f"Auditing: {filepath.name}")
            file_result = self.audit_file(filepath)
            self.results['files'].append(file_result)
            self.results['files_scanned'] += 1
            self.results['total_violations'] += len(file_result['violations'])
            self.results['total_warnings'] += len(file_result['warnings'])
            self.results['total_info'] += len(file_result['info'])
        
        return self.results
    
    def generate_report(self) -> str:
        """Generate compliance audit report"""
        report = []
        report.append("=" * 80)
        report.append("ENHANCED COMPLIANCE AUDIT REPORT")
        report.append("Based on NYS Housing Anti-Discrimination Disclosure (DOS-2156)")
        report.append("=" * 80)
        report.append("")
        report.append(f"Files Scanned: {self.results['files_scanned']}")
        report.append(f"HIGH-SEVERITY Violations: {self.results['total_violations']}")
        report.append(f"MEDIUM-SEVERITY Warnings: {self.results['total_warnings']}")
        report.append(f"INFO Items: {self.results['total_info']}")
        report.append("")
        
        if self.results['total_violations'] == 0:
            report.append("✅ NO HIGH-SEVERITY VIOLATIONS FOUND")
        else:
            report.append("❌ HIGH-SEVERITY VIOLATIONS DETECTED - MUST FIX BEFORE PUBLISHING")
        
        report.append("")
        report.append("=" * 80)
        
        # Detailed findings
        for file_result in self.results['files']:
            if file_result['total_issues'] == 0:
                continue
                
            report.append(f"\n📄 FILE: {file_result['file']}")
            report.append("-" * 80)
            
            if file_result['violations']:
                report.append(f"\n🚨 VIOLATIONS ({len(file_result['violations'])})")
                for v in file_result['violations']:
                    report.append(f"\n  Line {v['line']}: {v['type']}")
                    report.append(f"  Found: '{v['text']}'")
                    report.append(f"  Context: {v['context'][:200]}...")
                    report.append(f"  ⚠️  {v['recommendation']}")
            
            if file_result['warnings']:
                report.append(f"\n⚠️  WARNINGS ({len(file_result['warnings'])})")
                for w in file_result['warnings'][:10]:  # Limit to first 10
                    report.append(f"\n  Line {w['line']}: {w['type']}")
                    report.append(f"  Found: '{w['text']}'")
                    report.append(f"  💡 {w['recommendation']}")
                if len(file_result['warnings']) > 10:
                    report.append(f"\n  ... and {len(file_result['warnings']) - 10} more warnings")
            
            report.append("")
        
        report.append("\n" + "=" * 80)
        report.append("END OF REPORT")
        report.append("=" * 80)
        
        return "\n".join(report)


def main():
    upload_dir = Path('/home/ubuntu/upload')
    output_dir = Path('/home/ubuntu/property-showcase/compliance-audit')
    output_dir.mkdir(exist_ok=True)
    
    auditor = EnhancedComplianceAuditor(upload_dir)
    results = auditor.audit_all_files()
    
    report = auditor.generate_report()
    
    # Save report
    report_path = output_dir / 'enhanced-compliance-audit-report.txt'
    report_path.write_text(report, encoding='utf-8')
    
    # Save JSON
    json_path = output_dir / 'enhanced-compliance-audit-results.json'
    json_path.write_text(json.dumps(results, indent=2), encoding='utf-8')
    
    print("\n" + "=" * 80)
    print("ENHANCED COMPLIANCE AUDIT COMPLETE")
    print("=" * 80)
    print(f"Files Scanned: {results['files_scanned']}")
    print(f"Violations (HIGH): {results['total_violations']}")
    print(f"Warnings (MEDIUM): {results['total_warnings']}")
    print(f"Info (LOW): {results['total_info']}")
    print(f"\nReport saved to: {report_path}")
    print(f"JSON results saved to: {json_path}")
    print("=" * 80)
    
    print("\n" + report)


if __name__ == '__main__':
    main()
