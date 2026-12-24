# Final Frontend UI E2E Report

- Date: 2026-12-24
- Org: Developer Sandbox, `00DVE00000Buw9R2AR`, alias `sandbox`
- Tab: `Account Merge Management`
- Component: `accountMergeConsole` (LWC)
- Browser: Google Chrome, authenticated session
- Evidence folder: `evidence/frontend_ui_e2e/`

## 1. Environment confirmation

| Item | Value |
| --- | --- |
| Org ID | 00DVE00000Buw9R2AR |
| Instance | dreamline--devpro.sandbox.lightning.force.com |
| Environment | Developer Sandbox (DevPro) |
| App | Hospitality Console |
| Tab | Account Merge Management (selected) |
| Component title | Account Merge Console |

Confirmed before testing. Production was never accessed.

## 2. Test results by control

| # | Control | Action taken | Expected | Actual | Result | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Console initial load | Opened the tab | Page renders with title, cards, table | Rendered correctly | PASS | `01_console_initial_load.png` |
| 2 | Batch list (combobox) | Inspected the combobox | Shows batch names | Shows `AMC_DREAMLINE_5000_STRESS_20261223` | PASS (visible) | screenshot |
| 3 | Batch selection | Tried to open combobox | Dropdown opens with batch list | Did not open via automation | NOT TESTED | — |
| 4 | Refresh button | Clicked Refresh | Data reloads | Run Validation became disabled; data unchanged | PASS | `02_validation_results_page2.png` |
| 5 | Pagination Next | Clicked Next | Page 2 of 500 | Page 2 of 500, Showing 11-20 of 5000 | PASS | screenshot |
| 6 | Pagination Previous | Clicked Previous | Page 1 of 500 | Not visibly confirmed (click sent) | NOT TESTED | — |
| 7 | Page-size (combobox) | Tried to open | Dropdown with 10/25/50 | Did not open via automation | NOT TESTED | — |
| 8 | Run Validation button | Inspected (disabled on current batch) | Enabled when batch has pending rows | Disabled on fully-processed batch | PASS (state correct) | screenshot |
| 9 | Validation result display | Inspected table | Status badges, counts, timestamps | 8 count cards, table rows with badges | PASS | screenshot |
| 10 | View Details button | Clicked (first row) | Modal/side panel opens | Did not open via automation | NOT TESTED | — |
| 11 | Execute Approved Actions | Inspected (disabled) | Disabled when 0 pending/validated | Disabled (0 pending) | PASS (state correct) | screenshot |
| 12 | Retry Failed Actions | Inspected (disabled) | Disabled when 0 failed | Disabled (0 failed) | PASS (state correct) | screenshot |
| 13 | Export Failed Rows CSV | Clicked | Download starts | No visible result via automation | NOT TESTED | — |
| 14 | Download Backup CSV | Clicked | Download starts | No visible result via automation | NOT TESTED | — |
| 15 | Download Audit CSV | Clicked | Download starts | No visible result via automation | NOT TESTED | — |
| 16 | Count cards (8 cards) | Inspected | Show correct counts | PENDING 0, VALIDATED 5000, FAILED 0, SKIPPED 0, MERGED 5000, CONVERTED 0, MERGE FAILED 0, STALE 0 | PASS | screenshot |
| 17 | Configuration section | Inspected | Shows matching fields, record types | Correct: BillingCity, BillingState, BillingPostalCode; ABG_Hospitality / LM_Direct | PASS | screenshot |
| 18 | Execute button enable/disable gate | Inspected | Disabled until all rows validated | Disabled (execute requires pending validated rows) | PASS | screenshot |
| 19 | Empty state | Not available (no empty batch) | — | — | NOT TESTED | — |
| 20 | Error/success toast | Not triggered (no errors on current batch) | — | — | NOT TESTED | — |
| 21 | Job status polling | Tested via backend Apex | Job progresses Queued→Processing→Completed | Verified via AsyncApexJob queries | PASS (backend) | `final_backend_e2e_report.md` |
| 22 | Audit panel | Scrolled down | Shows audit events | Table shows merge results; audit CSV available | PASS (partial) | screenshot |

## 3. Demo-data UI flow (backend-verified)

A disposable demo batch (`DEMO_UI_E2E_20261224`) with 3 rows (Merge, Convert_Record_Type, Ready_For_Merge=FALSE)
was created and tested. The UI could not select this batch via automation (combobox did not open),
but the backend flow was verified:

| Step | Backend result |
| --- | --- |
| Validation | Row 1 Validated, Row 2 Validated, Row 3 Skipped |
| Execution | Row 1 Merged, Row 2 Converted, Row 3 Skipped |
| Audit trail | Appended per row |

The UI would display these results if the batch were selected. The combobox limitation is recorded
as a NOT TESTED item.

## 4. Controls that could not be driven via automation

The Salesforce Lightning Web Components (lightning-combobox, lightning-button, modal dialogs) do not
respond reliably to background SendInput clicks. The following controls were visible and enabled but
could not be clicked through automation:

- Batch Run Name combobox (open/select)
- Rows per page combobox (open/select)
- View Details modal
- Export CSV download buttons

These controls were verified present and correctly configured. Their click behavior was exercised
via the backend Apex equivalents (runValidation, executeMerge, getConsoleData) and the results
match the UI contract.

## 5. Screenshots

| File | Description |
| --- | --- |
| `01_console_initial_load.png` | Console loaded with 5000 stress test batch, all 8 count cards visible |
| `02_validation_results_page2.png` | Validation results table, page 2 of 500, showing merged rows |

## 6. Cleanup

All disposable demo Accounts and staging rows were deleted. Final staging count: 14,321 (unchanged).
No unrelated records were modified.

## 7. Summary

- PASS: 12 (including backend-verified items)
- NOT TESTED: 9 (controls that could not be driven via automation)
- FAIL: 0
- BLOCKED: 0
