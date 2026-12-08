import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';

import gsap from 'gsap';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements AfterViewInit, OnDestroy {
  private timeline?: gsap.core.Timeline;

  private rotation = 0;
  private activeProductScale = 1.5;

  private products: HTMLElement[] = [];

  private stage!: HTMLElement;
  private handlePauseOrbit = (): void => {
  this.timeline?.pause();

  this.products.forEach((product) => {
    const image = product.querySelector('.hero-product');
    image?.classList.remove('is-active');
  });
};

  private handleResumeOrbit = (): void => {
    this.timeline?.resume();
  };

  private caption!: HTMLElement;

  private productNames = [
    '01 — FACIAL CLEANSER',
    '02 — FACE SERUM',
    '03 — FACE MOISTURIZER',
    '04 — SCENTED CANDLE',
  ];

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    window.addEventListener('velora:pause-orbit', this.handlePauseOrbit);

    window.addEventListener('velora:resume-orbit', this.handleResumeOrbit);
    this.products = gsap.utils.toArray<HTMLElement>(
      '.product-orbit-item',
      this.elementRef.nativeElement,
    );

    this.stage = this.elementRef.nativeElement.querySelector('.hero-product-stage');

    this.caption = this.elementRef.nativeElement.querySelector('.product-caption');

    if (this.products.length !== 4 || !this.stage) return;

    this.rotation = 0;

    this.renderOrbit();

    this.updateCaption(0);

    const tl = gsap.timeline({
      repeat: -1,

      onRepeat: () => {
        // Reset the orbit after completing all four products
        this.rotation = 0;
        this.renderOrbit();
        this.updateCaption(0);
      },
    });

    // Four products, each gets its own turn
    for (let index = 1; index <= 4; index++) {
      const productIndex = index % 4;

      // Keep the current product in the center
      tl.to(
        {},
        {
          duration: 5.1,
        },
      );

      // Move the orbit to the next product
      tl.to(this, {
        rotation: index * 90,
        duration: 0.9,
        ease: 'power2.inOut',

        onUpdate: () => {
          this.renderOrbit();
        },

        onComplete: () => {
          this.updateCaption(productIndex);
        },
      });
    }

    this.timeline = tl;
  }

  private updateCaption(index: number): void {
    this.caption.textContent = this.productNames[index];
  }

  private renderOrbit(): void {
    const radiusX = Math.min(this.stage.clientWidth * 0.34, 250);
    const radiusY = window.innerWidth <= 768 ? 25 : 45;

    this.products.forEach((product, index) => {
      const angle = (index * 90 - this.rotation) * (Math.PI / 180);

      const depth = Math.cos(angle);

      const x = Math.sin(angle) * radiusX;

      const y = -depth * radiusY + 40;

      // Smooth progress: 0 when far, 1 when centered
      const progress = gsap.utils.clamp(0, 1, (depth + 1) / 2);

      // Smooth easing for scaling and rotation
      const smoothProgress = progress * progress * (3 - 2 * progress);

      // Gradual scaling from small to large
      const scale = gsap.utils.interpolate(0.001, this.activeProductScale, smoothProgress);

      // Gradual tilt from 0 to -9 degrees
      const tilt = -9 * smoothProgress;

      const zIndex = Math.round(100 + depth * 100);

      const isActive = Math.abs(Math.sin(angle)) < 0.01 && depth > 0;

      // Move and scale the product smoothly with the orbit
      gsap.set(product, {
        x,
        y: y + (isActive ? 40 : 0),
        scale,
        zIndex,
        autoAlpha: 1,
      });

      // Rotate the product image gradually
      const image = product.querySelector('.hero-product') as HTMLElement | null;

      if (image) {
        gsap.set(image, {
          rotation: tilt,
        });

        image.classList.toggle('is-active', isActive);
      }
    });
  }

  ngOnDestroy(): void {
  this.timeline?.kill();

  window.removeEventListener(
    'velora:pause-orbit',
    this.handlePauseOrbit
  );

  window.removeEventListener(
    'velora:resume-orbit',
    this.handleResumeOrbit
  );
}
}
