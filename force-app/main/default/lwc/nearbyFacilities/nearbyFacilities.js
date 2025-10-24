import { LightningElement, api, track } from 'lwc';
import getNearbyFacilities from '@salesforce/apex/NearbyFacilitiesController.getNearbyFacilities';

export default class NearbyFacilities extends LightningElement {
    @api recordId; // current Account Id
    @track facilities = [];
    @track error;
    radius = 10;

    columns = [
        { label: 'Name', fieldName: 'Name', type: 'text' },
        { label: 'City', fieldName: 'BillingCity', type: 'text' },
        { label: 'State', fieldName: 'BillingState', type: 'text' }
    ];

    handleRadiusChange(event) {
        this.radius = event.target.value;
    }

    handleSearch() {
        getNearbyFacilities({ accountId: this.recordId, radiusMiles: this.radius })
            .then(result => {
                this.facilities = result;
                this.error = undefined;
            })
            .catch(error => {
                this.error = error.body.message;
                this.facilities = [];
            });
    }
}