# Documentation Update Inventory

- Date: 2026-12-24
- Folder: `D:\Salesforce Advanced Account Merge\Dreamline_Account_Merge_Documentation`
- Source of truth: deployed Sandbox metadata + `reports/final_*_report.md` + `reports/sandbox_final_*`

## 1. Files in the documentation folder

### Root
| File | Type | Status |
| --- | --- | --- |
| `index.html` | HTML overview | Needs update (test count 38 -> 63, test run id) |

### client/
| File | Type | Status |
| --- | --- | --- |
| `client/client-guide.html` | Client guide | Needs update (scenario counts, test run) |
| `client/excel-upload-guide.html` | Upload guide | Accurate (10 columns match) |
| `client/salesforce-ui-guide.html` | UI guide | Needs update (button names, pagination) |
| `client/final-results.html` | Results | Needs update (test counts) |

### developer/
| File | Type | Status |
| --- | --- | --- |
| `developer/developer-guide.html` | Architecture | Needs update (old object names: Account_Merge_Audit__c, Account_Merge_Lock__c, New_Account_Merge_Config__mdt) |
| `developer/apex-execution.html` | Apex guide | Review |
| `developer/batch-processing.html` | Batch guide | Review |
| `developer/soql-reference.html` | SOQL guide | Review |
| `developer/troubleshooting.html` | Troubleshooting | Review |
| `developer/workbench-guide.html` | Workbench | Review |

### reports/
| File | Type | Status |
| --- | --- | --- |
| `reports/final-acceptance.html` | Acceptance | Needs update (38 tests -> 63, test run ids) |
| `reports/stress-test.html` | Stress test | Retain as historical (5,000 stress test) |
| `reports/evidence-index.html` | Evidence index | Review |
| `reports/premium-architecture-visual-report.md` | Visual report | Review |

### publishing/
| Folder | Type | Status |
| --- | --- | --- |
| `publishing/version-a/` | Published vA | Retain as historical (older published copy) |
| `publishing/version-b/` | Published vB (git repo) | Sync target for GitHub push |

### assets/
| Folder | Status |
| --- | --- |
| `assets/css/style.css` | Keep |
| `assets/images/` | Keep; new screenshots go in `evidence/frontend_ui_e2e/` |
| `assets/excel/` | Keep (templates) |
| `assets/js/app.js` | Keep |

### scripts/
| File | Status |
| --- | --- |
| `scripts/README.md` | Keep |
| `scripts/apex/*.apex` | Keep (verified against current Apex) |
| `scripts/soql/*.soql` | Keep |

## 2. Required new files (this audit)

| File | Purpose |
| --- | --- |
| `documentation_update_inventory.md` | This file |
| `documentation_update_report.md` | Summary of updates |
| `final_frontend_ui_e2e_report.md` | Phase 3: live UI test results |
| `final_documentation_release_report.md` | Phase 3: release report |

## 3. Outdated references to fix

- "38 / 38 passed" -> "63 / 63 passed"
- "Test run 707VE000049ks9x" -> "707VE00004AQ6AN"
- "Last deployment 0AfVE00000R7FkL0AV (3 components, 38 tests)" -> "0AfVE00000R8aWb0AJ (7 components, 63 tests)"
- "New_Account_Merge_Config__mdt" -> removed (no CMDT for config; only Merge_Field_Mapping__mdt remains)
- "Account_Merge_Audit__c" -> now `Audit_Trail__c` long-text field on staging
- "Account_Merge_Lock__c" -> now sentinel staging row `__EXECUTION_LOCK__`
- "Config v1.0" -> simplified architecture, no config CMDT version

## 4. Historical files (retained, not rewritten)

- `publishing/version-a/` entire tree
- `reports/stress-test.html` (5,000 stress test evidence)
- All files under `publishing/version-b/` that are older than this audit
- `Dreamline_Account_Merge_Documentation_BACKUP_20261223_162116` (outside this folder)
