import { Component, inject, input, signal, type OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../../cart/services/cart.service.js';
import { Router } from '@angular/router';
import type { Cart } from '../../../cart/models/cart.interface.js';
import { CurrencyPipe } from '@angular/common';
import { AddressService } from '../../../acount/services/address.service.js';
import type { Address } from '../../../acount/models/address.interface.js';

@Component({
  imports: [ReactiveFormsModule, CurrencyPipe],
  selector: 'app-checkout',
  styleUrl: './checkout.component.css',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);
  private readonly addressService = inject(AddressService);
  selectedAddressId = signal<string | null>(null);

  cartItems = signal<Cart>({} as Cart);
  addresses = signal<Address[]>([]);

  paymentMethod = signal<'cash' | 'online'>('cash');
  id = input('');

  selectPayment(method: 'cash' | 'online'): void {
    this.paymentMethod.set(method);
  }

  ngOnInit(): void {
    this.getAllProductCart();
    this.getUserAddresses();
  }
  getAllProductCart() {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartItems.set(res.data);
      },
    });
  }
  getUserAddresses() {
    this.addressService.getUserAddresses().subscribe({
      next: (res) => {
        this.addresses.set(res.data);
      },
    });
  }
  checkoutForm = this.fb.group({
    shippingAddress: this.fb.group({
      city: ['', [Validators.required, Validators.minLength(2)]],
      details: ['', [Validators.required, Validators.minLength(10)]],
      phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    }),
  });
  selectAddress(address: Address) {
    this.selectedAddressId.set(address._id);
    this.checkoutForm.controls.shippingAddress.reset({
      city: address.city ?? '',
      details: address.details ?? '',
      phone: address.phone ?? '',
    });
  }
  useDifferentAddress(): void {
    this.selectedAddressId.set('custom');
    this.checkoutForm.controls.shippingAddress.reset({
      city: '',
      details: '',
      phone: '',
    });
  }

  onSubmitCheckout() {
    if (this.checkoutForm.valid) {
      if (this.paymentMethod() === 'cash') {
        // cash
        this.cartService.createCashOrder(this.id(), this.checkoutForm.value).subscribe({
          next: (res) => {
            this.router.navigate(['/orders']);
          },
        });
      } else {
        // visa
        this.cartService.createCheckOut(this.id(), this.checkoutForm.value).subscribe({
          next: (res) => {
            window.open(res.session.url, '_self');
          },
        });
      }
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }
}
