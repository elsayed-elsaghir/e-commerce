import { Component, inject, signal, type OnDestroy, type OnInit } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service.js';
import type { Product } from '../../../../core/models/product.interface.js';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../cart/services/cart.service.js';
import { finalize } from 'rxjs';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-wishlist',
  styleUrl: './wishlist.component.css',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent implements OnInit, OnDestroy {
  private readonly wishlistService = inject(WishlistService);
  private readonly cartService = inject(CartService);

  allWishlistProducts = signal<Product[]>([]);
  isLoading = signal(false);
  readonly loadingProductId = signal<string | null>(null);
  readonly addedProductId = signal<string | null>(null);
  private addedTimeoutId: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.getUserWishlist();
  }
  ngOnDestroy(): void {
    if (this.addedTimeoutId) {
      clearTimeout(this.addedTimeoutId);
    }
  }
  getUserWishlist() {
    this.wishlistService.getUserWishlist().subscribe({
      next: (res) => {
        this.allWishlistProducts.set(res.data);
      },
    });
  }
  onAddToCart(productId: string) {
    this.isLoading.set(true);
    this.loadingProductId.set(productId);
    this.cartService
      .addToCart(productId)
      .pipe(
        finalize(() => {
          this.isLoading.set(false);
          this.loadingProductId.set(null);
        }),
      )
      .subscribe({
        next: (res) => {
          console.log(res);
          this.addedProductId.set(productId);

          if (this.addedTimeoutId) {
            clearTimeout(this.addedTimeoutId);
          }

          this.addedTimeoutId = setTimeout(() => {
            this.addedProductId.set(null);
            this.addedTimeoutId = null;
          }, 1000);
        },
      });
  }
  removeProductFromWishlist(productId: string) {
    this.wishlistService.removeProductFromWishlist(productId).subscribe({
      next: () => {
        this.getUserWishlist();
      },
    });
  }
}
