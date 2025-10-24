public with sharing class NearbyFacilitiesController {
    @AuraEnabled(cacheable=true)
    public static List<Account> getNearbyFacilities(Id accountId, Decimal radiusMiles) {
        Account current = [SELECT Id, Name, BillingLatitude, BillingLongitude
                            FROM Account
                            WHERE Id = :accountId LIMIT 1];

        if (current.BillingLatitude == null || current.BillingLongitude == null) {
            return new List<Account>();
        }

        // Basic “distance” calculation (Haversine simplified)
        List<Account> nearby = [
            SELECT Id, Name, BillingCity, BillingState, BillingLatitude, BillingLongitude
            FROM Account
            WHERE Id != :accountId
              AND DISTANCE(BillingAddress, GEOLOCATION(:current.BillingLatitude, :current.BillingLongitude), 'mi') < :radiusMiles
            ORDER BY DISTANCE(BillingAddress, GEOLOCATION(:current.BillingLatitude, :current.BillingLongitude), 'mi')
        ];

        return nearby;
    }
}