# Screenshot and Evidence Index

All screenshots were captured from the live Chrome window on the Dreamline Developer Sandbox
(`dreamline--devpro.sandbox.lightning.force.com/lightning/n/Account_Merge_Management`) with the real console
page, and each one was opened and checked before it was indexed.

## Client console (batch AMC_FINAL_20261223)

| File | Purpose | Verified |
|---|---|---|
| `client/02_UI_Validation_Started.png` | Validation started from the console; toast shows the job id; live chunk panel visible. | Yes: console page only, text readable, browser tab strip cropped in the web copy. |
| `client/03_UI_Validation_Results.png` | Counts after validation: Pending 0, Validated 4, Skipped 1, all others 0; gate open. | Yes |
| `client/04_UI_Audit_Trail.png` | Audit Trail with four SUCCESS and one SKIPPED event for the held row. | Yes |
| `client/05_UI_Validation_Details_All_Scenarios.png` | All five rows with rule path, override reason, NONE explanation and skip reason. | Yes |
| `client/06_UI_Confirmation_Dialog.png` | Confirmation dialog: "Merge rows queued: 3. Record Type Conversion rows queued: 1. Skipped rows excluded: 1." plus the warning and disabled confirm button. Cancelled, nothing executed. | Yes |
| `client/13_UI_Narrow_625px.png` | Console in a 625 px window: toolbar buttons wrap, count cards stack, no text cut off. One small horizontal scrollbar was visible at the bottom of the page. | Yes. This is the narrowest width Chrome allowed on the desktop; an exact 480 px viewport was not reached. |

Note: the approval for this round covers only the 5,000-row merge dataset. The five scenario rows were left
validated and were not executed, by design.

## Stress test (batch AMC_DREAMLINE_5000_STRESS_20261223)

| File | Purpose | Verified |
|---|---|---|
| `stress_test/08_UI_Stress_Batch_5000_Pending.png` | 5,000 pending rows, gate blocked before validation. | Yes |
| `stress_test/09_UI_Validation_Running_5000.png` | Validation job running, 0 of 50 chunks, toast with job id. | Yes |
| `stress_test/10_UI_Execution_Gate_Open_5000.png` | After validation: Validated 5000, no gate banner, page 1 of 500. | Yes |
| `stress_test/11_UI_Confirm_Dialog_Ready_5000.png` | Dialog ready: backup box ticked, CONFIRM MERGE typed, confirm button enabled, counts 5000 / 0 / 0. | Yes |
| `stress_test/12_UI_After_Execution_5000_Merged.png` | After execution: Merged 5000, Merge Failed 0, Execute button disabled, rows show "Native merge succeeded. Master 001VE000019f3SUYAY retained." | Yes |

## Data and job evidence

| File | Purpose |
|---|---|
| `baseline/source_hashes.txt` | SHA-256 of every source file before the test. |
| `baseline/baseline.json` | Org, counts, configuration and test baseline. |
| `regression_baseline/test-result-707VE000049ks9x.json` | Baseline Apex regression result (38/38). |
| `regression_final/` | Final Apex regression result after all testing. |
| `stress_test/children_before_merge.csv` | 5,000 child Accounts before the merge, with Record Type and MasterRecordId. |
| `stress_test/master_before_merge.csv` | Master Account before the merge. |
| `stress_test/pre-merge-backup-AMC_DREAMLINE_5000_STRESS_20261223.csv` | Console backup export of the 5,000 staging rows. |
| `stress_test/final_reconciliation.json` | Raw SOQL output for the final reconciliation. |

## Screenshots that were NOT captured

| Item | Reason | What replaces it |
|---|---|---|
| Data Loader window | The graphical Data Loader client was not driven for the uploads. | Bulk API 2.0 job ids and the exact CSV files. |
| Developer Console | Execute Anonymous was run from the CLI (`sf apex run`) instead of the console window. | The Apex scripts and their debug output in this folder. |
| Workbench | Queries were run with `sf data query` against the same REST API. | The SOQL files in `scripts/soql` and the raw JSON results. |
| Tablet and mobile viewport captures of the console | Only a 625 px window capture was possible; Chrome clamps the window to about 500 px client width and the exact 480 px viewport was not reached. | `client/13_UI_Narrow_625px.png`, plus the CSS breakpoints at 900, 768, 640 and 480 px checked in source. |

The documentation website uses the cropped web copies in
`Dreamline_Account_Merge_Documentation/assets/images/`, which come from the original files above.
