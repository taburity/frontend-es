import { Injectable, inject } from '@angular/core';
import { HousingLocation } from './housing-location';
import { AuthService } from './auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class HousingService {

  private authService = inject(AuthService);
  url = 'http://localhost:8080/location'

  constructor() { }

  private getAuthHeaders(): Record<string, string> {
    const token = this.authService.getToken();
    return token
      ? { 'Authorization': `Bearer ${token}` }
      : {};
  }

  async getAllHousingLocations(): Promise<HousingLocation[]> {
    const data = await fetch(this.url, {
      headers: this.getAuthHeaders()
    });
    if (!data.ok) {
      throw new Error('Failed to retrieve housing locations');
    }
    return await data.json();
  }

  async getHousingLocationById(id: number): Promise<HousingLocation | undefined> {
    const response = await fetch(`${this.url}/get/${id}`, {
      headers: this.getAuthHeaders()
    });
    if (!response.ok) {
      throw new Error('Failed to retrieve housing location');
    }
    return await response.json();
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(`Application submitted for ${firstName} ${lastName} at ${email}`);
  }

  async addLocation(housingLocation: HousingLocation) {
    const response = await fetch(`${this.url}/create`, {
      method: "POST",
      headers: {
        ...this.getAuthHeaders(),
        "Content-Type": "application/json"
      },
      body: JSON.stringify(housingLocation)
  });
    const data = await response.json();
    console.log(data);
  }
}
