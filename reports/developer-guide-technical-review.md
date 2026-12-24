# Developer Guide technical review

## Files reviewed
- `developer/developer-guide.html` (premium architecture page, 1909 lines)
- Supporting: `force-app/main/default/classes/ABG_Account_Merge_Helper.cls`, object metadata, CMDT metadata

## Corrections applied
1. Replaced 3 references to non-existent field `Success__c` with `Last_Action_Success__c`:
   - Audit Trail Structure card (line ~1130)
   - Component table row for Audit_Trail__c (line ~1267)
   - Fixed Rules list (line ~1301)
2. Clarified that audit status (SUCCESS/SKIPPED/FAILED) is derived via `deriveAuditStatus()`, not stored.
3. Rewrote the 10 CSV column list to show Excel/CSV headers without `__c`, with a note that Salesforce API field names use `__c`.

## Verified against source
- Architecture: one object (`Account_Merge_Staging__c`), one CMDT (`Merge_Field_Mapping__mdt`, 3 records), 4 Apex classes, 1 LWC (`accountMergeConsole`). Confirmed.
- Record Types: `ABG_Hospitality` (master/conversion target), `LM_Direct` (child). Confirmed.
- Audit storage: `Audit_Trail__c` long-text field on staging (not a separate object). Confirmed in schema and code.
- Concurrency: `__EXECUTION_LOCK__` sentinel staging row with `FOR UPDATE`. Confirmed in `acquireExecutionLock()`.
- Batch sizes: validation scope 100 (live) / 200 (tests); merge scope 10 (live) / 200 (tests). Confirmed.
- Audit trail max 32768 chars, soft cap 30000 with omitted marker. Confirmed (`TRAIL_FIELD_MAX`, `TRAIL_SOFT_MAX`).
- `Direct_Sales_Override__c` is a real internal field used in audit export; not an upload header. Documented as such.
- `Execution_Timestamp__c`, `Merge_Result__c`, `Action_Type__c` are real and used. Confirmed.

## Remaining limitations
- The premium architecture page is a large single-file HTML with embedded SVG/CSS. It does not use the standard sidebar navigation on the page body, but the top-level site sidebar (injected by other pages) still links to it.
- No mobile-specific layout review was performed beyond the existing responsive CSS.

## Result
Developer guide now matches the current deployed implementation. All obsolete `Success__c` references removed.
