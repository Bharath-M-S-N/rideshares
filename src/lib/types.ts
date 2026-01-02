export type Ride = {
    id: string;
    pickupLocation: string;
    dropLocation: string;
    timeWindowStart: string;
    timeWindowEnd: string;
    driverId?: string;
    passengerIds?: string[];
    rideStatus: 'Pooling' | 'In Progress' | 'Completed' | 'Canceled';
    totalFare: number;
    driverShare?: number;
    passengerShare?: number;
    platformFee?: number;
    securityCode?: string;
};