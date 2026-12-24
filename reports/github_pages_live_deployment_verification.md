# GitHub Pages live deployment verification

## Actual Pages publishing source

- Repository: `https://github.com/ercelectrical2020/dreamline-account-merge-docs`
- Branch: `master`
- Folder: repository root (`/`)
- Mechanism: classic GitHub Pages (no GitHub Actions workflow in the repository)
- Local working copy: `Dreamline_Account_Merge_Documentation/publishing/version-b`
- Live URL: `https://ercelectrical2020.github.io/dreamline-account-merge-docs/`

## Root cause of stale website

Incomplete stale-content cleanup inside the publishing directory. The publishing directory and branch were already
correct; specific pages still carried `38 / 38`, "conversion not executed", `__c`-suffixed Excel headers and
missing Developer Testing Guide navigation. Full detail: `reports/github_pages_publishing_root_cause.md`.

## Previous vs corrected publishing path

- Previous: `publishing/version-b` on `master` at root (unchanged location).
- Corrected: same location. Content corrected in place.

## GitHub commit SHA

- New commit: `bce9bf0` (pushed to `origin/master`)
- Previous: `28a6d20`

## GitHub Pages deployment status

- Push completed: `28a6d20..bce9bf0 master -> master`
- Live `Last-Modified` after push: `Thu, 24 Dec 2026 12:18:02 GMT` (updated from `11:50:30 GMT`)
- Live `ETag`: `6b2d0d7a-1ede`
- Deployment: successful (HTTP 200 on all checked URLs).

## Live URLs opened and verified

| # | URL | Result |
|---|-----|--------|
| 1 | `https://ercelectrical2020.github.io/dreamline-account-merge-docs/index.html?v=bce9bf0` | HTTP 200; sidebar now links to Developer testing guide (line 37) |
| 2 | `https://ercelectrical2020.github.io/dreamline-account-merge-docs/developer/developer-guide.html?v=bce9bf0` | HTTP 200; current architecture content present |
| 3 | `https://ercelectrical2020.github.io/dreamline-account-merge-docs/developer/developer-testing-guide.html?v=bce9bf0` | HTTP 200; "Verified test run ID: 707VE00004AQ6AN (63/63 passed, 0 failures)" |
| 4 | `https://ercelectrical2020.github.io/dreamline-account-merge-docs/developer/soql-reference.html?v=bce9bf0` | HTTP 200; `Account_Merge_Staging__c` queries present |
| 5 | `https://ercelectrical2020.github.io/dreamline-account-merge-docs/reports/final-acceptance.html?v=bce9bf0` | HTTP 200; "Record Type conversion execution: Pass"; no "Not executed" |

Additional navigation-linked pages opened and verified (HTTP 200, stale-term scan 0):
`client/client-guide.html`, `client/excel-upload-guide.html`, `client/final-results.html`,
`client/salesforce-ui-guide.html`, `developer/apex-execution.html`, `developer/batch-processing.html`,
`developer/troubleshooting.html`, `developer/workbench-guide.html`, `reports/evidence-index.html`,
`reports/stress-test.html`.

## Evidence of current content returned by each URL

- `index.html`: sidebar contains `<a href="developer/developer-testing-guide.html">Developer testing guide</a>`.
- `client/final-results.html`: Apex regression card reads `63 / 63` with test run `707VE00004AQ6AN`; no "not executed" callout.
- `reports/final-acceptance.html`: conversion row reads `Pass`; stale limitation bullet replaced with current E2E evidence.
- `client/client-guide.html`: all 10 Excel headers listed without `__c` suffixes.
- `developer/apex-execution.html`: sidebar links to Developer testing guide.

## Stale-term scan results

Scan pattern: `Account_Merge_Audit__c|Account_Merge_Lock__c|New_Account_Merge_Config|Account_Merge_Config__mdt|Result_Text__c|Direct_Sales_Override__c|38 / 38|not executed`.

Result: 0 matches on every one of the 15 navigation-linked HTML pages (listed above).

Excel headers verified exactly:
`Batch_Run_Name`, `Master_Account_Id`, `Master_Account_Name`, `Child_Account_Id`, `Child_Account_Name`,
`Action_Type`, `Ready_For_Merge`, `Override_Metadata_Rules`, `Override_Validation_Fields`, `Override_Reason`.

## CSS / JS / image / link checks

- `assets/css/style.css`: HTTP 200.
- `assets/js/app.js`: HTTP 200.
- Relative link resolution on the 5 changed pages: 0 missing links.
- All 15 navigation-linked pages return HTTP 200.

## Confirmation that no Salesforce source code was pushed

Only documentation/website files were staged and pushed:
`client/client-guide.html`, `client/final-results.html`, `developer/apex-execution.html`,
`index.html`, `reports/final-acceptance.html`, `reports/github_pages_publishing_root_cause.md`.

No `force-app`, Apex, LWC, metadata, credentials or Salesforce source files were included.
`git diff --cached --name-only` was inspected before commit; no non-documentation paths were staged.
No `git add .` / `-A` / `-a`, no force push, no reset was used.
