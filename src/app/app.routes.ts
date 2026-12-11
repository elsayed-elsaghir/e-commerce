import { Routes } from '@angular/router';

import { register } from 'module';
import { loggedGuard } from './core/guards/logged-guard.js';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/pages/home/home.component.js').then((m) => m.HomeComponent),
  },
  {
    path: 'shop',
    loadComponent: () =>
      import('./features/shop/pages/shop/shop.component.js').then((m) => m.ShopComponent),
  },
  {
    path: 'category',
    loadComponent: () =>
      import('./features/categories/pages/categories/categories.component.js').then(
        (m) => m.CategoriesComponent,
      ),
  },
  {
    path: 'brand',
    loadComponent: () =>
      import('./features/brands/pages/brands/brands.component.js').then((m) => m.BrandsComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login.component.js').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/pages/register/register.component.js').then(
        (m) => m.RegisterComponent,
      ),
  },
  {
    path: 'forgetPassword',
    loadComponent: () =>
      import('./features/auth/pages/forget-password/forget-password.component.js').then(
        (m) => m.ForgetPasswordComponent,
      ),
  },
  {
    path: 'cart',
    canActivate: [loggedGuard],
    loadComponent: () =>
      import('./features/cart/pages/cart/cart.component.js').then((m) => m.CartComponent),
  },
  {
    path: 'wishlist',
    canActivate: [loggedGuard],
    loadComponent: () =>
      import('./features/wishlist/pages/wishlist/wishlist.component.js').then(
        (m) => m.WishlistComponent,
      ),
  },
  {
    path: 'checkout/:id',
    canActivate: [loggedGuard],
    loadComponent: () =>
      import('./features/payment/pages/checkout/checkout.component.js').then(
        (m) => m.CheckoutComponent,
      ),
  },
  {
    path: 'orders',
    canActivate: [loggedGuard],
    loadComponent: () =>
      import('./features/my-orders/my-orders.component.js').then((m) => m.MyOrdersComponent),
  },
  {
    path: 'forgetPassword',
    loadComponent: () =>
      import('./features/auth/pages/forget-password/forget-password.component.js').then(
        (m) => m.ForgetPasswordComponent,
      ),
  },
  {
    path: 'shop/:id/:slug',
    loadComponent: () =>
      import('./features/shop/pages/shop-details/shop-details.component.js').then(
        (m) => m.ShopDetailsComponent,
      ),
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
