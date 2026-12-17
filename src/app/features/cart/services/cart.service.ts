import { HttpClient } from '@angular/common/http';
import { inject, PLATFORM_ID, Service, signal } from '@angular/core';
import { tap, type Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development.js';
import { isPlatformBrowser } from '@angular/common';

@Service()
export class CartService {
  private readonly httpClient = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly _cartCount = signal<number>(0);
  readonly cartCount = this._cartCount.asReadonly();

  addToCart(productId: string): Observable<any> {
    return this.httpClient
      .post<any>(environment.baseUrl + `cart`, {
        productId: productId,
      })
      .pipe(tap((res) => this._cartCount.set(res.numOfCartItems ?? 0)));
  }
  getLoggedUserCart(): Observable<any> {
    return this.httpClient
      .get<any>(environment.baseUrl + `cart`)
      .pipe(tap((res) => this._cartCount.set(res.numOfCartItems ?? 0)));
  }
  updateCartItem(itemId: string, count: number): Observable<any> {
    return this.httpClient
      .put<any>(environment.baseUrl + `cart/${itemId}`, { count: count })
      .pipe(tap((res) => this._cartCount.set(res.numOfCartItems ?? 0)));
  }
  removeCartItem(itemId: string): Observable<any> {
    return this.httpClient
      .delete<any>(environment.baseUrl + `cart/${itemId}`)
      .pipe(tap((res) => this._cartCount.set(res.numOfCartItems ?? 0)));
  }
  removeAllCartItems(): Observable<any> {
    return this.httpClient
      .delete<any>(environment.baseUrl + `cart`)
      .pipe(tap((res) => this._cartCount.set(res.numOfCartItems ?? 0)));
  }
  createCashOrder(cartId: string, data: object): Observable<any> {
    return this.httpClient
      .post<any>(environment.baseUrl + `orders/${cartId}`, data)
      .pipe(tap((res) => this._cartCount.set(res.numOfCartItems ?? 0)));
  }
  private getAppUrl(): string {
    const baseUrl = isPlatformBrowser(this.platformId)
      ? window.location.origin
      : 'http://localhost:4200';

    return `${baseUrl}`;
  }

  createCheckOut(cartId: string, data: object): Observable<any> {
    const url = this.getAppUrl();

    return this.httpClient.post<any>(
      environment.baseUrl + `orders/checkout-session/${cartId}?url=${url}`,
      data,
    );
  }

  getUserOrders(userId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `orders/user/${userId}`);
  }
  clearCount(): void {
    this._cartCount.set(0);
  }
}
