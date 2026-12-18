
export interface ChargingStation {
    id: number;
    name: string;
    location: string;
    connector: string;
    power: number;
    status: string;
    createdAt: Date;
    brand: {
        id: number
    }
}

export interface Brand {
    id: number;
    name: string;
}

