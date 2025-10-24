trigger LimitSelfAssignedAccounts on Account (before insert, before update) {
    Set<Id> userIds = new Set<Id>();
    for (Account acc : Trigger.new) {
        if (acc.OwnerId == UserInfo.getUserId() && acc.Self_Assigned__c == true)
            userIds.add(acc.OwnerId);
    }

    if (!userIds.isEmpty()) {
        Integer countSelf = [
            SELECT COUNT() FROM Account
            WHERE OwnerId = :UserInfo.getUserId()
            AND Self_Assigned__c = TRUE
        ];
        if (countSelf >= 3) {
            for (Account acc : Trigger.new) {
                if (acc.OwnerId == UserInfo.getUserId() && acc.Self_Assigned__c == true)
                    acc.addError('You cannot self-assign more than 3 accounts.');
            }
        }
    }
}