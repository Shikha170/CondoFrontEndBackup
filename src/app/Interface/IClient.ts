export interface Customer {
    id: number;
    name: string;
    country: {
        name: string;
        code: string;
    };
    price:number;
    company: string;
    date: string;
    status: string;
    verified: boolean;
    activity: number;
    representative: Representative;
    balance: number;
}

export interface Representative {
    name: string;
    image: string;
}
