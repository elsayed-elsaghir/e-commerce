import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment.development.js';
import type { Observable } from 'rxjs';

@Service()
export class ProductService {
  private readonly httpClient = inject(HttpClient);

  getAllProducts(pageNumber: number): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products?limit=20&page=${pageNumber}`);
  }
  getSingleProduct(productId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products/${productId}`);
  }
  getAllCategories(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `categories`);
  }
}
