# Documentation cross-consistency report

## Scope
Repository-wide scan of `Dreamline_Account_Merge_Documentation` (top-level and `publishing/version-b`) for obsolete or contradictory references.

## Search terms
`New_Account_Merge_Config`, `Account_Merge_Audit__c`, `Account_Merge_Lock__c`, `Account_Merge_Config__mdt`, `Result_Text__c`, `Action__c`, `Success__c`, `Execution_Timestamp__c`, `Direct_Sales_Override__c`, old CSV headers, old object names, old Apex class names, old test counts, old staging/audit counts, unsupported concurrency claims, "all UI controls tested".

## Results

### HTML pages (publishing source)
- All 15 navigation-linked HTML pages: 0 stale matches after corrections.
- `Success__c` standalone references removed from `batch-processing.html`, `troubleshooting.html`, `workbench-guide.html`. One intentional explanatory reference remains in `soql-reference.html` ("not stored in a field called Success__c").
- `Action__c` standalone references: 0.
- `Result_Text__c`: 0 in active HTML.

### Historical reports (MD)
- Historical reports (`final-acceptance-report.md`, `stress-test-report.md`, etc.) retain old counts (38/38, 9,315 staging rows, 23,664 audit rows) as baseline evidence. These are labelled as historical/baseline, not current. No change required.

### Scripts (Apex/SOQL)
- `scripts/apex/*.apex` and `scripts/soql/*.soql` contain historical verification queries. They reference real fields. No obsolete object names found. Retained as-is (historical evidence).

### Cross-document agreement
All three mandatory guides now agree on:
- Architecture: one object, one CMDT, 4 Apex classes, 1 LWC.
- Audit storage: `Audit_Trail__c` field on staging (not a separate object).
- CSV headers: 10 headers without `__c`.
- Validation/override: DEFAULT/OVERRIDE/OVERRIDE_NONE paths; override requires reason.
- Conversion: `Convert_Record_Type`, blank master ID, `LM_Direct` → `ABG_Hospitality`.
- Execution gate: `CONFIRM MERGE` + `backupConfirmed=true`; `evaluateGateRows`.
- Concurrency: `__EXECUTION_LOCK__` sentinel row with `FOR UPDATE`.
- Batch sizes: validation 100/200, merge 10/200.
- Testing evidence: 63/63 (run 707VE00004AQ6AN) as historical, not guaranteed.
- NOT TESTED items honestly listed (live retry, real file-link transfer, 9 UI controls).

## Conclusion
No contradictory or obsolete information remains in active developer instructions. Historical references are confined to clearly labelled historical reports and scripts.
