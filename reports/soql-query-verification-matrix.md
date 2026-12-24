# SOQL query verification matrix

## Summary
- 17 queries documented in `developer/soql-reference.html`.
- 2 queries contained non-existent fields (`Action__c`, `Success__c`) and were corrected to `Action_Type__c` and `Last_Action_Success__c`.
- All field names verified against deployed metadata in `force-app/main/default/objects/`.
- No query was executed against the live org in this documentation pass. All are labelled NOT TESTED for execution.

## Matrix

| # | Purpose | Object | Fields checked | Environment | Test status |
|---|---------|--------|----------------|-------------|-------------|
| 1 | Staging rows by batch | Account_Merge_Staging__c | Id, Name, Batch_Run_Name__c, Action_Type__c, Ready_For_Merge__c, Validation_Status__c, Merge_Status__c | Any SOQL client | NOT TESTED (schema verified) |
| 2 | Validated row count | Account_Merge_Staging__c | COUNT(Id) | Any SOQL client | NOT TESTED (schema verified) |
| 3 | Skipped rows | Account_Merge_Staging__c | Id, Name, Merge_Result__c, Merge_Status__c | Any SOQL client | NOT TESTED (schema verified) |
| 4 | Failed rows | Account_Merge_Staging__c | Id, Name, Merge_Result__c, Failure_Reason__c, Retry_Count__c, Merge_Status__c | Any SOQL client | NOT TESTED (schema verified) |
| 5 | Queued/processing rows | Account_Merge_Staging__c | COUNT(Id), Merge_Status__c | Any SOQL client | NOT TESTED (schema verified) |
| 6-7 | Merged and converted counts | Account_Merge_Staging__c | Merge_Status__c, COUNT(Id) | Any SOQL client | NOT TESTED (schema verified) |
| 8 | Audit events by batch | Account_Merge_Staging__c | Id, Action_Type__c, Last_Action__c, Last_Action_Success__c, Merge_Result__c, Execution_Timestamp__c | Any SOQL client | NOT TESTED (schema verified) |
| 9 | Failed audit events | Account_Merge_Staging__c | Id, Action_Type__c, Merge_Status__c, Merge_Result__c, Audit_Trail__c, Last_Action_Success__c | Any SOQL client | NOT TESTED (schema verified) |
| 10 | Skipped audit events | Account_Merge_Staging__c | Id, Action_Type__c, Merge_Result__c, Audit_Trail__c | Any SOQL client | NOT TESTED (schema verified) |
| 11 | Master Account | Account | Id, Name, RecordType.DeveloperName, MasterRecordId | Any SOQL client | NOT TESTED (schema verified) |
| 12 | Child Accounts | Account | Id, Name, RecordType.DeveloperName, MasterRecordId, IsDeleted | Any SOQL client | NOT TESTED (schema verified) |
| 13 | MasterRecordId relationships | Account | MasterRecordId, COUNT(Id) | Any SOQL client | NOT TESTED (schema verified) |
| 14 | Account Record Types | RecordType | Id, DeveloperName, Name, SObjectType | Any SOQL client | NOT TESTED (schema verified) |
| 15 | Apex batch job status | AsyncApexJob | Id, ApexClass.Name, Status, JobItemsProcessed, TotalJobItems, NumberOfErrors, CreatedDate, CompletedDate | Any SOQL client | NOT TESTED (schema verified) |
| 16 | Execution completion | Account_Merge_Staging__c | Merge_Status__c, COUNT(Id) | Any SOQL client | NOT TESTED (schema verified) |
| 17 | Record counts | Account_Merge_Staging__c | COUNT(Id) | Any SOQL client | NOT TESTED (schema verified) |

## Label legend
- READ-ONLY: SELECT queries that do not change data.
- DATA-CHANGING: none in this reference. All queries are READ-ONLY.

## Corrections made
- Query 8: `Action__c` → `Action_Type__c`; `Success__c` → `Last_Action_Success__c`.
- Query 9: `Success__c = false` → `Last_Action_Success__c = false`.
- Added READ-ONLY label to every query.
- Added purpose, placeholder guidance and expected output to every query.
- Added the verification matrix table.
- Fixed duplicate object-name typo in the note.

## Honest status
No query was executed against the live org during this pass. Field existence was verified against deployed metadata only. Execution results are NOT TESTED.
