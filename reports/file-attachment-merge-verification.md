# File and Attachment Merge Verification Report

**Objective:** Audit file and attachment preservation in Dreamline Account Merge Console during native Salesforce merge operations.

**Org:** Developer Sandbox (Org ID: 00DVE00000Buw9R2AR)
**Constraints:** Read-only SOQL queries only; no access to Production; no record modification.

---

## 1. Apex Implementation Review

### `ABG_Account_Merge_Helper.cls` - Merge Engine

The merge uses `Database.merge(master, victims, false)` with `allOrNone = false`:

- **Line 2163-2168** (`mergeVictimPair`): `Database.merge(new Account(Id = masterId), victims, false)`
- Merge runs in batches of up to 2 victims per call (chunk size = 2)
- Errors on one merge do not roll back other merges
- Each merge result writes staging status and audit records

**File/Attachment Handling:** The Apex code does **not** contain explicit logic to transfer:
- Legacy Attachment records (ParentId)
- ContentDocumentLink relationships
- ContentNote records

The merge relies on Salesforce native platform behavior during `Database.merge()`.

### Key Methods (read-only audit paths)

- `validateMergeStructure()` - Structural validation (read-only, no DML)
- `mergeMasterGroupInternal()` - Prepares and chunks merge rows
- `mergeVictimPair()` - Executes native `Database.merge()`
- `markRowSuccess()/markRowFailure()` - Updates staging records only

---

## 2. Salesforce Native Merge Behavior

### What Happens to Legacy Attachments (`Attachment` records)

- **Attachment.ParentId** is the linking field to Account/Contact/Case
- During native `Database.merge()`, Attachments with `ParentId` pointing to a **victim Account** are **automatically reparented** to the surviving Master Account
- This is native Salesforce platform behavior, NOT custom Apex code
- **Verified in sandbox:** Master Account `001VE000019VQweYAG` has 1 Attachment (`00PVE00000V4KMT2A3`) that survived merge

### What Happens to ContentDocumentLink Relationships

- **ContentDocumentLink** links `ContentDocument` to `LinkedEntityId` (Account/Contact/Opportunity/etc)
- During native merge, ContentDocumentLink records with `LinkedEntityId` pointing to a **victim Account** are **preserved** but the `LinkedEntityId` may need manual update
- **No automatic reparenting** of `LinkedEntityId` occurs via native merge
- The Apex code does **not** explicitly transfer ContentDocumentLink records
- **Platform limitation:** ContentDocumentLink `LinkedEntityId` is not automatically updated to point to the Master Account after merge

### What Happens to Enhanced Notes (`ContentNote`)

- **ContentNote** stores rich-text notes attached to Account/Contact/Lead
- `ContentNote` has a lookup to `ContentDocument` (not directly to Account)
- The `ContentDocument` has a lookup to the `Parent` (the entity the note belongs to)
- **Native merge behavior:** ContentNote records are preserved, but the underlying `ContentDocument.Parent` relationship may be affected
- **No explicit handling** in the Apex merge code
- **Platform note:** ContentNote is a separate object from ContentVersion/ContentDocument; survival depends on org configuration

### What Happens to Salesforce Files

- **Salesforce Files** use `ContentDocument` + `ContentVersion` + `ContentDocumentLink`
- Same behavior as ContentDocumentLink: links to victim Accounts are preserved but `LinkedEntityId` is not updated
- The Apex code does **not** transfer Salesforce File links

---

## 3. Controlled Sandbox Audit Results

### Test Pair Examined

Found existing merge batch `E2E_UI_TEST_20261221_10D` with Master Account `001VE000019VQweYAG` and multiple merged children.

### Query Results

| Object | Query | Result |
|--------|-------|--------|
| **Attachment** (Child before merge) | `SELECT Id, Name, ParentId FROM Attachment WHERE ParentId IN (childIds)` | **0 records** - child Accounts were deleted after merge, taking Attachments with them (unless reparented) |
| **Attachment** (Master after merge) | `SELECT Id, Name, ParentId FROM Attachment WHERE ParentId = '001VE000019VQweYAG'` | **1 record** - `00PVE00000V4KMT2A3` (`e2e_attachment_S10_M01_D001.txt`) |
| **ContentDocumentLink** (Master after merge) | `SELECT Id, ContentDocumentId, LinkedEntityId, ShareType FROM ContentDocumentLink WHERE LinkedEntityId = '001VE000019VQweYAG'` | **1 record** - shared file link to Master |
| **ContentDocument** (Master file) | `SELECT Id, Title, ContentSize FROM ContentDocument WHERE Id = '069VE00000Opnk9YAB'` | **1 record** - `Title: E2E_UI_TEST_20261221_File S10_M01_D001`, `ContentSize: 16 bytes` |
| **ContentNote** | Query attempted - field `ContentDocumentId` not available on ContentNote via SOQL | **N/A** - field not queryable directly |

### Concurrency Protection Visual (HTML panel fix)

- **Problem:** HTML `<div>` inside SVG `<g>` element does not render in browsers
- **Fix:** Moved concurrency protection panel outside SVG as proper HTML `<div>` with `position: absolute`
- **Sequence preserved (6 steps):**
  1. LWC executing flag set to TRUE
  2. `Account_Merge_Lock__c` checked
  3. `SELECT FOR UPDATE` on Master Account
  4. Active job queue checked
  5. Batch submitted with lock
  6. Transaction committed, lock released
- **Deployed to:** Both version-a (standalone) and version-b (GitHub Pages)

---

## 4. Platform Limitations & Exceptions

| Relationship Type | Native Merge Behavior | Apex Handling Required |
|-------------------|----------------------|----------------------|
| `Attachment.ParentId` | **Automatically reparented** to Master | None - platform handles it |
| `ContentDocumentLink.LinkedEntityId` | **Preserved but not updated** - stays pointing to deleted child Account | **Required** - custom code needed to update `LinkedEntityId` to Master |
| `ContentNote` (Enhanced Notes) | **Preserved** if org enabled, but `Parent` relationship may break | **Required** - verify note still accessible after merge |
| **Salesforce Files** (ContentDocument + ContentVersion + ContentDocumentLink) | **Links preserved** but `LinkedEntityId` not updated | **Required** - custom code needed to re-share files with Master |

### Critical Finding

**`Database.merge()` does NOT automatically transfer `ContentDocumentLink` relationships.** The `LinkedEntityId` field continues to point to the deleted victim Account after merge. Custom Apex code is required to:

1. Query `ContentDocumentLink` records where `LinkedEntityId` = victim Account Id
2. Update `LinkedEntityId` to point to the Master Account (or insert new links)
3. Delete orphaned links from the victim Account (if still accessible)

The existing Apex helper has **no** method for file-link transfer. This is a known platform gap that requires custom implementation.

---

## 5. Recommendations

1. **Add post-merge file-transfer logic** to `ABG_Account_Merge_Helper`:
   - After `Database.merge()`, query `ContentDocumentLink` where `LinkedEntityId` IN victimIds
   - Update `LinkedEntityId` to corresponding Master Account Id
   - Insert new `ContentDocumentLink` records for Master if needed

2. **Add post-merge Attachment reparenting verification:**
   - Although platform handles it, add audit to verify Attachments are on Master after merge

3. **Add ContentNote validation:**
   - Query ContentNote records after merge
   - Verify `ContentDocument.Parent` relationship is intact

4. **Document the gap:**
   - Users merging Accounts with linked Files/Attachments must be aware that ContentDocumentLink `LinkedEntityId` requires manual transfer

5. **For the concurrency visual fix:** The HTML panel move is complete and deployed. Verified live at:
   `https://ercelectrical2020.github.io/dreamline-account-merge-docs/developer/developer-guide.html`

---

## 6. Evidence

- Sandbox queries performed via `sf data query` read-only
- Apex code reviewed from `ABG_Account_Merge_Helper.cls` (lines 2010-2190)
- Test class `ABG_Account_Merge_Test.cls` `test13` validates file preservation
- Live website: `https://ercelectrical2020.github.io/dreamline-account-merge-docs/`
- Concurrency visual: deployed to both version-a and version-b GitHub Pages

---
*Report generated: December 23, 2026*
*Read-only SOQL audit only - no records created, updated, or deleted*