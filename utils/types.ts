export type Airport = {
    id: string;
    type: 'airport';
    attributes: {
        name: string;
        city: string;
        country: string;
        iata: string;
        icao: string;
        latitude: string;
        longitude: string;
        altitude: number;
        timezone: string;
    };
};

export type AirportInfo = {
    altitude: number;
    city: string;
    country: string;
    iata: string;
    icao: string;
    id: number;
    latitude: string;
    longitude: string;
    name: string;
    timezone: string;
};

export type Distance = {
    attributes: {
        from_airport: AirportInfo;
        kilometers: number;
        miles: number;
        nautical_miles: number;
        to_airport: AirportInfo;
    };
    id: string;
    type: 'airport_distance';
};
