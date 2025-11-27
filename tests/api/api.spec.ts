import { test, expect } from '@playwright/test';
import { AirportGapApiClient } from '../../utils/airport-gap-api-client';

test.describe('Airport Gap API Tests', () => {
  let apiClient: AirportGapApiClient;

  test.beforeEach(async ({ request }) => {
    apiClient = new AirportGapApiClient(request);
  });

  test('Scenario 1: Verify Airport Count', async () => {
    console.log('Starting airport count verification...');
    const airportCount = await apiClient.getAirportCount();
    expect(airportCount, 'Response should contain exactly 30 airports').toBe(30);
  });

  test('Scenario 2: Verify Specific Airports', async () => {
    const expectedAirports = ['Akureyri Airport', 'St. Anthony Airport', 'CFB Bagotville'];

    const airportNames = await apiClient.getAirportNames();
    expectedAirports.forEach((expected) => {
      expect(airportNames, `List of airports should include ${expected}`).toContain(expected);
    });
  });

  test('Scenario 3: Verify Distance Between Airports', async () => {
    const expectedAirports = ['KIX', 'NRT'];
    const expectedMinDistance = 400;

    const distance = await apiClient.calculateDistance(expectedAirports);
    expect(distance, `Distance between ${expectedAirports[0]} and ${expectedAirports[1]} 
      should be greater than ${expectedMinDistance} km`).toBeGreaterThan(expectedMinDistance);
  });
});
