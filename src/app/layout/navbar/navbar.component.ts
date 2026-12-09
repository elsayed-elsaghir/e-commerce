import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  effect,
  inject,
  PLATFORM_ID,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Dropdown, initFlowbite } from 'flowbite';
import { FlowbiteService } from '../../core/services/flowbite.service.js';
import { AuthService } from '../../features/auth/services/auth.service.js';
import { CartService } from '../../features/cart/services/cart.service.js';

export interface NavUser {
  name?: string;
  email?: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit, OnDestroy {
  private readonly flowbiteService = inject(FlowbiteService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);

  isLoggedIn = this.authService.isLoggedIn;
  cartCount = this.cartService.cartCount;
  private readonly rawUser = signal<NavUser | null>(null);
  private userDropdown: Dropdown | null = null;

  userName = computed(() => this.rawUser()?.name || 'User');
  userEmail = computed(() => this.rawUser()?.email || '');

  constructor() {
    effect(() => {
      const loggedIn = this.isLoggedIn();
      this.loadUserFromStorage();

      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      if (loggedIn) {
        this.cartService.getLoggedUserCart().subscribe({
          error: () => this.cartService.clearCount(),
        });
        queueMicrotask(() => this.initUserDropdown());
      } else {
        this.cartService.clearCount();
        this.destroyUserDropdown();
      }
    });
  }

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite(() => {
      initFlowbite();
      if (this.isLoggedIn()) {
        this.initUserDropdown();
      }
    });
  }

  ngOnDestroy(): void {
    this.destroyUserDropdown();
  }

  private initUserDropdown(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const triggerEl = document.getElementById('user-menu-button');
    const targetEl = document.getElementById('user-dropdown');

    if (triggerEl && targetEl) {
      this.destroyUserDropdown();
      this.userDropdown = new Dropdown(targetEl, triggerEl, {
        placement: 'bottom-end',
      });
    }
  }

  private destroyUserDropdown(): void {
    if (this.userDropdown) {
      this.userDropdown.destroy();
      this.userDropdown = null;
    }
  }

  private loadUserFromStorage(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.rawUser.set(null);
      return;
    }

    const stored = localStorage.getItem('user');
    if (!stored) {
      this.rawUser.set(null);
      return;
    }

    try {
      this.rawUser.set(JSON.parse(stored) as NavUser);
    } catch {
      this.rawUser.set(null);
    }
  }

  logout(): void {
    this.destroyUserDropdown();
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('user');
    }
    this.rawUser.set(null);
    this.authService.logout();
  }
}
