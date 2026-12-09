import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartService } from '../../services/cart.service.js';
import { CurrencyPipe } from '@angular/common';
import type { CartItem } from '../../models/cart.interface.js';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-cart',
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent {
  private readonly cartService = inject(CartService);
  allProductCart = signal<CartItem[]>([]);
  totalCartPrice = signal<number>(0);
  numOfCartItems = signal<number>(0);

  ngOnInit(): void {
    this.getAllProductCart();
  }
  getAllProductCart() {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log(res);
        this.allProductCart.set(res.data.products);
        this.totalCartPrice.set(res.data.totalCartPrice);
        this.numOfCartItems.set(res.numOfCartItems);
      },
    });
  }

  updateCart(productId: string, count: number) {
    this.cartService.updateCartItem(productId, count).subscribe({
      next: (res) => {
        this.getAllProductCart();
      },
    });
  }

  removeCartItem(itemId: string) {
    this.cartService.removeCartItem(itemId).subscribe({
      next: (res) => {
        this.getAllProductCart();
      },
    });
  }
  removeAllCartItems() {
    this.cartService.removeAllCartItems().subscribe({
      next: (res) => {
        this.getAllProductCart();
      },
    });
  }
}
