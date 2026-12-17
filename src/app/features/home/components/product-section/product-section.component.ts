import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  inject,
  OnInit,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { NgxPaginationModule } from 'ngx-pagination';
import { ProductCardComponent } from '../../../../shared/ui/components/product-card/product-card.component.js';
import { TitleSectionComponent } from '../../../../shared/ui/components/title-section/title-section.component';
import { ProductService } from '../../../../core/services/product.service.js';
import type { Product } from '../../../../core/models/product.interface.js';
import { WishlistService } from '../../../wishlist/services/wishlist.service.js';

@Component({
  imports: [ProductCardComponent, TitleSectionComponent, NgxPaginationModule],
  selector: 'app-product-section',
  styleUrl: './product-section.component.css',
  templateUrl: './product-section.component.html',
})
export class ProductSectionComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly wishlistService = inject(WishlistService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly productSection = viewChild<ElementRef<HTMLElement>>('productSection');

  allProducts = signal<Product[]>([]);

  pageSize = signal(0);
  p = signal(1);
  total = signal(0);

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(pageNumber: number = 1): void {
    this.productService.getAllProducts(pageNumber).subscribe({
      next: (res) => {
        this.allProducts.set(res.data);
        this.pageSize.set(res.metadata.limit);
        this.p.set(res.metadata.currentPage);
        this.total.set(res.results);
      },
    });
  }

  pageChanged(e: number): void {
    this.getAllProducts(e);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.productSection()?.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
}
