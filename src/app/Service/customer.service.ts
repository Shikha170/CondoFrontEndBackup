import { Injectable } from '@angular/core';
import { Customer } from '../Interface/ICustomer';

@Injectable({
    providedIn: 'root'
})
export class CustomerService {
    getCustomersLarge(): Promise<Customer[]> {
        // Simulated API call (replace with actual API call if available)
        return new Promise((resolve) => {
            setTimeout(() => {
                const customers: Customer[] = [
                    {
                        id: 1,
                        name: 'John Doe',
                        country: { name: 'United States', code: 'US' },
                        representative: { name: 'Amy Elsner', image: 'amyelsner.png' },
                        date: new Date('2025-01-15'),
                        balance: 1500,
                        status: 'Qualified',
                        activity: 70,
                        verified: true
                    },
                    {
                        id: 2,
                        name: 'Jane Smith',
                        country: { name: 'India', code: 'IN' },
                        representative: { name: 'Anna Fali', image: 'annafali.png' },
                        date: new Date('2025-02-20'),
                        balance: 2500,
                        status: 'Unqualified',
                        activity: 45,
                        verified: false
                    }
                ];
                resolve(customers);
            }, 1000); // Simulates delay
        });
    }
}