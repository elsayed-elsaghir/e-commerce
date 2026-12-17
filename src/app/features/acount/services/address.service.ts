import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment.development.js';
import type { Observable } from 'rxjs';

@Service()
export class AddressService {
  private readonly httpClient = inject(HttpClient);

  getUserAddresses(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `addresses`);
  }
  getSpecificAddress(addressId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `addresses/addressId`);
  }
  addAddress(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `addresses`, data);
  }
  removeAddress(addressId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `addresses/${addressId}`);
  }
}
