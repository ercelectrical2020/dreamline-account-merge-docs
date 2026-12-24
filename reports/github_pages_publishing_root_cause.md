# GitHub Pages publishing root cause

## Actual publishing source

- Repository: `https://github.com/ercelectrical2020/dreamline-account-merge-docs`
- Branch: `master`
- Commit at inspection: `28a6d209bf24` (latest on `origin/master`)
- Folder: repository root (`/`), classic GitHub Pages (no GitHub Actions workflow present in the repository)
- Local working copy: `Dreamline_Account_Merge_Documentation/publishing/version-b` (this directory)
- Live URL: `https://ercelectrical2020.github.io/dreamline-account-merge-docs/index.html`

There is no `.github/workflows` directory in the repository. GitHub Pages is configured as a classic
branch-based site on `master` at the root folder. The repository root and the deployed artifact are
the same directory tree.

## Directories checked

| Directory | Role | Git repo? | Published? |
|-----------|------|-----------|------------|
| `Dreamline_Account_Merge_Documentation/` (top level) | Documentation source (extra scripts, Excel, CSV) | No | No |
| `Dreamline_Account_Merge_Documentation/publishing/version-a/` | Older snapshot | No | No |
| `Dreamline_Account_Merge_Documentation/publishing/version-b/` | Publishing source (git repo, remote origin) | Yes | Yes |

The top-level documentation folder and `publishing/version-b` contained byte-identical HTML before this fix
(`diff -rq` reported no differing files). Therefore the publishing directory was NOT stale relative to the
documentation source. The two trees were already in sync.

## Root cause of the stale website

The stale content was NOT caused by a wrong publishing directory and NOT by browser cache. It was caused by
incomplete stale-content cleanup inside the publishing directory itself. The previous corrective pass updated
many pages but missed these specific items, all of which were still present in `publishing/version-b` and
therefore in the deployed site:

1. `client/final-results.html` — Apex regression card still read `38 / 38` instead of `63 / 63`.
2. `client/final-results.html` — callout still stated Record Type conversion was "not executed", although
   conversion execution is now proven (DEMO_UI_E2E_20261224, Row 2 converted LM_Direct to ABG_Hospitality).
3. `reports/final-acceptance.html` — "Record Type conversion execution" row still showed
   `Not executed` (warn badge) instead of `Pass`.
4. `reports/final-acceptance.html` — known-limitations bullet still claimed conversion was not run.
5. `client/client-guide.html` — the 10 Excel/Data Loader headers were listed with `__c` suffixes, which
   conflicts with the required header form (no `__c` suffixes).
6. `index.html` and `developer/apex-execution.html` — sidebars did not link to
   `developer/developer-testing-guide.html`, although the page exists and other pages link to it.

## What was corrected

All of the above items were fixed directly in `publishing/version-b` (the actual publishing source) and the
same files were copied to the top-level documentation folder to keep the two trees identical:

- `client/final-results.html`: `38 / 38` -> `63 / 63`; conversion callout rewritten to reflect executed E2E evidence.
- `reports/final-acceptance.html`: conversion row -> `Pass`; stale limitation bullet replaced with current evidence.
- `client/client-guide.html`: 10 headers rewritten without `__c` suffixes.
- `index.html`: sidebar now links to Developer testing guide.
- `developer/apex-execution.html`: sidebar now links to Developer testing guide.

After the fix, a full scan of all HTML in `publishing/version-b` for the obsolete terms
(`Account_Merge_Audit__c`, `Account_Merge_Lock__c`, `New_Account_Merge_Config`, `Account_Merge_Config__mdt`,
`Result_Text__c`, `Direct_Sales_Override__c`, `38 / 38`, `not executed`) returned zero matches.

## Previous publishing path vs corrected publishing path

- Previous publishing path: `publishing/version-b` on `master` at root (unchanged).
- Corrected publishing path: same. No directory change was required. The defect was content, not location.

## Conclusion

No change to the GitHub Pages source directory or branch was needed. The fix was to complete the stale-content
cleanup inside the already-correct publishing directory, then commit and push, and verify the live site.
