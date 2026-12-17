import { Component, inject, signal, type OnInit } from '@angular/core';
import { BannerComponent } from '../../../../shared/ui/components/banner/banner.component';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service.js';
import { jwtDecode } from 'jwt-decode';
import { AuthService } from '../../../auth/services/auth.service.js';
import type { Order } from '../../models/order.interface.js';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, DatePipe, CurrencyPipe],
  selector: 'app-orders',
  styleUrl: './orders.component.css',
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  private readonly cartService = inject(CartService);
  private readonly authService = inject(AuthService);

  allUserOrder = signal<Order[]>([]);

  ngOnInit(): void {
    let token: any = jwtDecode(this.authService.getToken()!);
    this.getUserOrders(token.id);
  }
  getUserOrders(userId: string) {
    this.cartService.getUserOrders(userId).subscribe({
      next: (res) => {
        console.log(res);
        this.allUserOrder.set(res);
      },
    });
  }

  readonly expandedOrderIds = signal<Set<string>>(new Set());

  isExpanded(orderId: string): boolean {
    return this.expandedOrderIds().has(orderId);
  }

  toggleDetails(orderId: string): void {
    this.expandedOrderIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(orderId)) {
        next.delete(orderId);
      } else {
        next.add(orderId);
      }
      return next;
    });
  }
}
