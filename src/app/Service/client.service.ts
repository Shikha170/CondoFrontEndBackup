import { Injectable } from '@angular/core';
import { Customer } from '../Interface/IClient';

@Injectable({
    providedIn: 'root'
})
export class CustomerService {
    private customers: Customer[] = [
        {
            id: 1000,
            name: 'James Butt',
            country: { name: 'Algeria', code: 'dz' },
            price: 65,
            company: 'Benton, John B Jr',
            date: '2015-09-13',
            status: 'unqualified',
            verified: true,
            activity: 17,
            representative: { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
            balance: 70663
        },
        {
            id: 1001,
            name: 'Josephine Darakjy',
            country: { name: 'Argentina', code: 'ar' },
            price: 65,
            company: 'Chanay, Jeffrey A Esq',
            date: '2019-02-09',
            status: 'qualified',
            verified: false,
            activity: 0,
            representative: { name: 'Anna Fali', image: 'annafali.png' },
            balance: 82429
        },
        {
            id: 1002,
            name: 'Art Venere',
            country: { name: 'Austria', code: 'at' },
            price: 65,
            company: 'Chemel, James L Cpa',
            date: '2018-03-11',
            status: 'new',
            verified: true,
            activity: 55,
            representative: { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
            balance: 83509
        }
        // Add more customers as needed
    ];

    getCustomersLarge(): Promise<Customer[]> {
        return new Promise((resolve) => {
            setTimeout(() => resolve(this.customers), 1000); // Simulated delay
        });
    }

    
}
