# Developer Testing Guide Verification

- Date: 2026-12-24

## 1. Guide location

developer/developer-testing-guide.html

## 2. Coverage checklist

| Section | Covered | Notes |
| --- | --- | --- |
| A. Environment verification | Yes | Sandbox alias, org ID, instance URL, sandbox check |
| B. Apex tests | Yes | Exact commands, test run ID 707VE00004AQ6AN, 63/63, unrelated failure guidance |
| C. Developer Console | Yes | Step-by-step, read-only examples, write examples clearly labeled |
| D. Workbench | Yes | Login, SOQL, job monitoring |
| E. E2E backend testing | Yes | 11 verified scenarios + 2 NOT TESTED |
| F. Frontend testing | Yes | 10 PASS + 9 NOT TESTED |
| G. Safety rules | Yes | Production prohibited, demo data only, cleanup required |

## 3. Read-only vs write distinction

All scripts are clearly labeled:
- Read-only scripts: sections C.3, C.4, C.5, C.6
- Write scripts: none provided for unknown/real Accounts
- Execution gate and merge scripts are documented in apex-execution.html with warnings

## 4. Safety verification

- No script merges unknown or real business Accounts.
- All examples use disposable demo batch names.
- Production access is explicitly prohibited.
- Cleanup is documented as required.

## 5. Conclusion

The developer testing guide is complete and covers all required sections. A Salesforce developer can independently reproduce the supported tests using this guide.
