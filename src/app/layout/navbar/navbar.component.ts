import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  effect,
  ElementRef,
  HostListener,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { FlowbiteService } from '../../core/services/flowbite.service.js';
import { AuthService } from '../../features/auth/services/auth.service.js';
import { CartService } from '../../features/cart/services/cart.service.js';
import { WishlistService } from '../../features/wishlist/services/wishlist.service.js';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit {
  private readonly flowbiteService = inject(FlowbiteService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);

  readonly isLoggedIn = this.authService.isLoggedIn;
  readonly cartCount = this.cartService.cartCount;
  readonly userName = computed(() => this.authService.user()?.name || 'User');
  readonly userEmail = computed(() => this.authService.user()?.email || '');
  wishlistCount = computed(() => this.wishlistService.wishlistIds().size);

  readonly isUserMenuOpen = signal(false);
  readonly isMobileUserMenuOpen = signal(false);
  private readonly userMenuWrapper = viewChild<ElementRef<HTMLElement>>('userMenuWrapper');
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  constructor() {
    effect(() => {
      const loggedIn = this.isLoggedIn();

      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      if (loggedIn) {
        this.cartService.getLoggedUserCart().subscribe({
          error: () => this.cartService.clearCount(),
        });
        this.wishlistService.getUserWishlist().subscribe({});
      } else {
        this.cartService.clearCount();
        this.isUserMenuOpen.set(false);
        this.isMobileUserMenuOpen.set(false);
      }
    });
  }

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite(() => {
      initFlowbite();
    });
  }

  toggleUserMenu(): void {
    this.isUserMenuOpen.update((open) => !open);
  }

  closeUserMenu(): void {
    this.isUserMenuOpen.set(false);
  }

  toggleMobileUserMenu(): void {
    this.isMobileUserMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.isMobileUserMenuOpen.set(false);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    document.querySelectorAll('[drawer-backdrop]').forEach((el) => el.remove());

    const drawerEl = document.getElementById('mobile-drawer');
    if (drawerEl) {
      drawerEl.classList.add('translate-x-full');
      drawerEl.setAttribute('aria-hidden', 'true');
    }

    document.body.classList.remove('overflow-hidden');
    this.menuButton()?.nativeElement.focus();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const wrapper = this.userMenuWrapper()?.nativeElement;
    if (wrapper && !wrapper.contains(event.target as Node)) {
      this.closeUserMenu();
    }
  }

  logout(): void {
    this.closeUserMenu();
    this.isMobileUserMenuOpen.set(false);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('user');
    }
    this.authService.logout();
  }
}
