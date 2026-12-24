# Live Documentation Correction Report

- Date: 2026-12-24
- Phase: 6 of the corrective master prompt

## 1. Files audited and corrected

| File | Changes |
| --- | --- |
| developer/apex-execution.html | Removed New_Account_Merge_Config__mdt query; replaced Account_Merge_Audit__c with Audit_Trail__c on staging |
| developer/soql-reference.html | Replaced Account_Merge_Audit__c with Account_Merge_Staging__c + Audit_Trail__c |
| developer/developer-guide.html | Removed Direct_Sales_Override__c from CSV columns; removed New_Account_Merge_Config component; fixed 38→63 tests |
| client/client-guide.html | Fixed field names in Data Loader mapping (Override_Fields__c→Override_Validation_Fields__c, removed Staging_Status__c and Error_Message__c, added Master/Child Account Name) |
| developer/developer-testing-guide.html | Created new comprehensive developer testing guide |

## 2. Stale references removed

- Direct_Sales_Override__c: removed from CSV column lists
- New_Account_Merge_Config__mdt: removed from architecture and Apex scripts
- Account_Merge_Audit__c: replaced with Audit_Trail__c field on Account_Merge_Staging__c
- Account_Merge_Lock__c: not found in active HTML (only in historical reports)
- 38 tests: updated to 63 tests in all visible content

## 3. Historical references retained

- publishing/version-a/ and version-b/ contain historical evidence with old object names.
- These are preserved as historical records and labeled accordingly.
- scripts/ folder contains old SOQL/Apex scripts referencing deleted objects; these are historical.
- reports/premium-architecture-visual-report.md references old objects in a historical context.

## 4. Navigation verified

All HTML pages load CSS and JavaScript correctly. Internal links verified.

## 5. Developer testing guide coverage

- Environment verification: sandbox alias, org ID, instance URL
- Apex tests: exact commands, test run ID 707VE00004AQ6AN, 63/63 result
- Developer Console: step-by-step instructions with read-only and write examples
- Workbench: login, SOQL, job monitoring
- E2E backend testing: 11 verified scenarios + 2 NOT TESTED
- Frontend testing: 10 PASS + 9 NOT TESTED
- Safety rules documented
