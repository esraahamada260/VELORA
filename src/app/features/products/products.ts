import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
} from '@angular/core';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProductTransition {
  name: string;
  heroImage: HTMLImageElement;
  cardImage: HTMLImageElement;
  clone: HTMLImageElement;
  start: DOMRect;
  end: DOMRect;
}

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products implements AfterViewInit, OnDestroy {
  private ctx?: gsap.Context;

  private transitions: ProductTransition[] = [];

  private cards: HTMLElement[] = [];

  private products = [
    'cleanser',
    'serum',
    'moisturizer',
    'candle',
  ];

  private isTransitionReady = false;

  private resizeTimer?: ReturnType<typeof setTimeout>;

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    this.ctx = gsap.context(() => {
      const section = this.elementRef.nativeElement.querySelector(
        '.products-section'
      ) as HTMLElement | null;

      if (!section) return;

      this.cards = gsap.utils.toArray<HTMLElement>(
        '.product-card-wrapper',
        section
      );

      if (this.cards.length !== 4) return;

      const cardImages = this.products.map((name) =>
        section.querySelector<HTMLImageElement>(
          `[data-product-image="${name}"]`
        )
      );

      if (cardImages.some((image) => !image)) return;

      const resolvedCardImages = cardImages as HTMLImageElement[];

      const prepareTransition = () => {
        if (this.isTransitionReady) return;

        // Stop the hero orbit before measuring.
        window.dispatchEvent(
          new CustomEvent('velora:pause-orbit')
        );

        this.transitions = [];

        const scrollX = window.scrollX;
        const scrollY = window.scrollY;

        this.products.forEach((name, index) => {
          const heroImage = document.querySelector<HTMLImageElement>(
            `.product-orbit-item[data-product="${name}"] .hero-product`
          );

          const cardImage = resolvedCardImages[index];

          if (!heroImage || !cardImage) return;

          const startRect = heroImage.getBoundingClientRect();
          const endRect = cardImage.getBoundingClientRect();

          const clone = heroImage.cloneNode(true) as HTMLImageElement;

          Object.assign(clone.style, {
            position: 'absolute',

            left: `${startRect.left + scrollX}px`,
            top: `${startRect.top + scrollY}px`,

            width: `${startRect.width}px`,
            height: `${startRect.height}px`,

            objectFit: 'contain',

            margin: '0',
            padding: '0',

            zIndex: '99999',
            pointerEvents: 'none',

            transform: 'none',
            translate: 'none',

            opacity: '1',
            visibility: 'visible',

            animation: 'none',
          });

          clone.classList.remove('is-active');

          document.body.appendChild(clone);

          gsap.set(heroImage, {
            autoAlpha: 0,
          });

          gsap.set(cardImage, {
            autoAlpha: 0,
          });

          this.transitions.push({
            name,
            heroImage,
            cardImage,
            clone,

            start: new DOMRect(
              startRect.left + scrollX,
              startRect.top + scrollY,
              startRect.width,
              startRect.height
            ),

            end: new DOMRect(
              endRect.left + scrollX,
              endRect.top + scrollY,
              endRect.width,
              endRect.height
            ),
          });
        });

        this.isTransitionReady = true;
      };

      const updateTransition = (progress: number) => {
        if (!this.isTransitionReady) return;

        this.transitions.forEach((item) => {
          const { start, end, clone } = item;

          const currentProgress = gsap.utils.clamp(
            0,
            1,
            progress
          );

          gsap.set(clone, {
            left: gsap.utils.interpolate(
              start.left,
              end.left,
              currentProgress
            ),

            top: gsap.utils.interpolate(
              start.top,
              end.top,
              currentProgress
            ),

            width: gsap.utils.interpolate(
              start.width,
              end.width,
              currentProgress
            ),

            height: gsap.utils.interpolate(
              start.height,
              end.height,
              currentProgress
            ),

            autoAlpha: currentProgress >= 0.999 ? 0 : 1,
          });

          gsap.set(item.cardImage, {
            autoAlpha: currentProgress >= 0.999 ? 1 : 0,
          });
        });
      };

      ScrollTrigger.create({
        trigger: section,

        start: 'top 90%',

        end: () => {
          if (window.innerWidth <= 480) {
            return '+=1800';
          }

          if (window.innerWidth <= 768) {
            return '+=1400';
          }

          if (window.innerWidth <= 1100) {
            return '+=1100';
          }

          return 'center 35%';
        },

        scrub: 1,

        invalidateOnRefresh: true,

        onEnter: prepareTransition,

        onEnterBack: prepareTransition,

        onUpdate: (self) => {
          if (!this.isTransitionReady && self.progress > 0) {
            prepareTransition();
          }

          if (!this.isTransitionReady) return;

          updateTransition(self.progress);
        },

        onLeaveBack: () => {
          this.resetTransition();

          window.dispatchEvent(
            new CustomEvent('velora:resume-orbit')
          );
        },
      });

    }, this.elementRef.nativeElement);

    ScrollTrigger.refresh();

    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = (): void => {
    clearTimeout(this.resizeTimer);

    this.resizeTimer = setTimeout(() => {
      this.resetTransition();

      ScrollTrigger.refresh();
    }, 300);
  };

  private resetTransition(): void {
    this.transitions.forEach((item) => {
      item.clone.remove();

      gsap.set(item.heroImage, {
        autoAlpha: 1,
      });

      gsap.set(item.cardImage, {
        autoAlpha: 1,
      });
    });

    this.transitions = [];

    this.isTransitionReady = false;
  }

  ngOnDestroy(): void {
    clearTimeout(this.resizeTimer);

    window.removeEventListener('resize', this.handleResize);

    this.resetTransition();

    this.ctx?.revert();

    ScrollTrigger.refresh();
  }
}
