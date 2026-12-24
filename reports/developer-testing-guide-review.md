# Developer testing guide review

## Files reviewed
- `developer/developer-testing-guide.html` (240 lines, expanded in this pass)

## Corrections applied (this pass)
0. Fixed subsection numbering: C.1–C.3, D.1–D.6, E.1–E.3, F.1–F.2, G.1–G.2 (was B/C/D/E/F under wrong parents).
1. Added Phase B — Metadata and configuration verification with 7 read-only checks:
   - B.1 Sandbox identity
   - B.2 Apex classes (4 expected)
   - B.3 LWC (accountMergeConsole)
   - B.4 Staging object and 18 required fields
   - B.5 CMDT records (3 expected)
   - B.6 Record Types (ABG_Hospitality, LM_Direct)
   - B.7 Sentinel lock row
2. Renumbered existing phases: Apex tests → C, Developer Console → D, Workbench → E, E2E backend → F, Frontend → G, Safety → H.
3. Fixed internal cross-reference (section C.4 → D.4).
4. Preserved all existing honest NOT TESTED labels (live retry, real file-link transfer, 9 untested UI controls).

## Verified against source
- Phase A environment commands use `sf org display --target-org sandbox` and read-only Apex identity check. Matches sandbox alias and org ID 00DVE00000Buw9R2AR.
- Phase C test command uses `sf apex run test --class-names ABG_Account_Merge_Test`. Class exists. 63 tests is historical evidence (run 707VE00004AQ6AN), not guaranteed.
- Phase D Developer Console scripts use real fields: `Account_Merge_Staging__c`, `Batch_Run_Name__c`, `Validation_Status__c`, `Merge_Status__c`, `Audit_Trail__c`, `Action_Type__c`, `Merge_Result__c`, `LastModifiedDate`. All verified.
- Phase F E2E matrix: 10 scenarios PASS (verified). Concurrency row changed from PASS (verified) to CODE-REVIEWED (not live-tested), because no genuine independent two-session live test was performed. Added concurrency to NOT TESTED list.
- Phase G lists 9 NOT TESTED UI controls; does not claim click behavior was verified.

## Honest status
- Backend E2E scenarios marked PASS are supported by prior audit evidence (anonymous Apex + REST SOQL), not by this documentation pass.
- UI control click behavior remains NOT TESTED; only presence/configuration was verified.
- Live retry and real file-link transfer remain NOT TESTED.
