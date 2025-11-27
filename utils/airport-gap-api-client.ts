import { APIRequestContext } from '@playwright/test';
import { Airport, Distance } from './types';

export class AirportGapApiClient {
  private baseUrl = 'https://airportgap.com/api';
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getAirports() {
    const response = await this.request.get(`${this.baseUrl}/airports`);

    return await response.json();
  }

  async getAirportCount() {
    const data = await this.getAirports();
    const count = data.data.length;

    return count;
  }

  async getAirportNames() {
    const data = await this.getAirports();
    const airports: Airport[] = data.data;
    const retrievedAirportNames = airports.map((airport: Airport) => airport.attributes.name);

    return retrievedAirportNames;
  }

  async calculateDistance(airportCodes: string[]) {
    const [fromAirportCode, toAirportCode] = airportCodes;
    const response = await this.request.post(`${this.baseUrl}/airports/distance`, {
      data: {
        from: fromAirportCode,
        to: toAirportCode,
      },
    });
    const data = await response.json();
    const distance: Distance = data.data;

    return distance.attributes.kilometers;
  }
}
