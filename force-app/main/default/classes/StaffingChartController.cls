public with sharing class StaffingChartController {
    @AuraEnabled(cacheable=true)
    public static List<AggregateResult> getFacilityData() {
        // Example: group child facilities by parent chain
        return [
            SELECT ParentId, COUNT(Id) totalFacilities
            FROM Account
            WHERE ParentId != NULL
            GROUP BY ParentId
        ];
    }
}