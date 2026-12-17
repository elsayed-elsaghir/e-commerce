import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { environment } from '../../../../environments/environment.development.js';
import { tap, type Observable } from 'rxjs';
import type { Product } from '../../../core/models/product.interface.js';

@Service()
export class WishlistService {
  private readonly httpClient = inject(HttpClient);

  wishlistIds = signal<Set<string>>(new Set());
  syncWishlistIds(products: Product[] | undefined | null) {
    const ids = new Set<string>();
    for (const item of products ?? []) {
      const id = item._id;
      if (id) {
        ids.add(id);
      }
    }
    this.wishlistIds.set(ids);
  }
  getUserWishlist(): Observable<any> {
    return this.httpClient
      .get<any>(environment.baseUrl + `wishlist`)
      .pipe(tap((res) => this.syncWishlistIds(res.data)));
  }
  addProductToWishlist(pId: string): Observable<any> {
    return this.httpClient.post<any>(environment.baseUrl + `wishlist`, { productId: pId }).pipe(
      tap((res) =>
        this.wishlistIds.update((prev) => {
          const next = new Set(prev);
          next.add(pId);
          return next;
        }),
      ),
    );
  }

  removeProductFromWishlist(productId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `wishlist/${productId}`).pipe(
      tap(() =>
        this.wishlistIds.update((prev) => {
          const next = new Set(prev);
          next.delete(productId);
          return next;
        }),
      ),
    );
  }
}
