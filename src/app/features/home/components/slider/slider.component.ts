import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
  type ElementRef,
} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-slider',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  styleUrl: './slider.component.css',
  templateUrl: './slider.component.html',
})
export class SliderComponent {
  swiperReady = signal(false);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  swiperEl =
    viewChild<
      ElementRef<HTMLElement & { swiper?: { slidePrev: () => void; slideNext: () => void } }>
    >('swiperEl');

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      const el = this.swiperEl()?.nativeElement;
      if (!el) return;

      // If using manual init (`init="false"`), call `el.initialize?.()` first

      requestAnimationFrame(() => {
        this.swiperReady.set(true);
      });
    }
  }
  prevSlide(): void {
    this.swiperEl()?.nativeElement?.swiper?.slidePrev();
  }

  nextSlide(): void {
    this.swiperEl()?.nativeElement?.swiper?.slideNext();
  }
}
