import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
} from '@angular/core';

import {
  DomSanitizer,
  SafeResourceUrl,
} from '@angular/platform-browser';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-brand-identity',
  imports: [],
  templateUrl: './brand-identity.html',
  styleUrl: './brand-identity.scss',
})
export class BrandIdentity implements AfterViewInit, OnDestroy {

  private ctx?: gsap.Context;

  private previousBodyOverflow = '';

  private animationFrameId?: number;

  isPreviewOpen = false;

  figmaEmbedUrl: SafeResourceUrl;

  private readonly figmaUrl =
    'https://www.figma.com/design/xZCRR4hsNX524N7SK9jVRe/Designs?node-id=97-2';

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private sanitizer: DomSanitizer,
  ) {
    const embedUrl =
      `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(this.figmaUrl)}`;

    this.figmaEmbedUrl =
      this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }


  ngAfterViewInit(): void {

    const root = this.elementRef.nativeElement;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // لو المستخدم مفضل الحركة الأقل، نعرض المحتوى بدون أنيميشن.
    if (reducedMotion) return;

    this.ctx = gsap.context(() => {

      // HEADING REVEAL

      const headingItems = root.querySelectorAll(
        '.identity-heading > *'
      );

      if (headingItems.length) {
        gsap.fromTo(
          headingItems,
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            immediateRender: false,

            scrollTrigger: {
              trigger: '.identity-heading',
              start: 'top 85%',
              once: true,
            },
          }
        );
      }


      // CARDS ENTRANCE

      const cards = gsap.utils.toArray<HTMLElement>(
        '.identity-card'
      );

      if (cards.length) {
        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 80,
            rotateX: 12,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 1.1,
            stagger: 0.18,
            ease: 'back.out(1.4)',
            immediateRender: false,

            scrollTrigger: {
              trigger: '.identity-board',
              start: 'top 85%',
              once: true,
            },
          }
        );
      }


      // CARD HOVER

      cards.forEach((card) => {

        const enter = () => {
          gsap.to(card, {
            y: -9,
            rotateX: 2,
            scale: 1.015,
            duration: 0.45,
            ease: 'power3.out',
          });
        };

        const leave = () => {
          gsap.to(card, {
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.65,
            ease: 'elastic.out(1, 0.55)',
          });
        };

        card.addEventListener('mouseenter', enter);
        card.addEventListener('mouseleave', leave);

        this.ctx?.add(() => {
          card.removeEventListener('mouseenter', enter);
          card.removeEventListener('mouseleave', leave);
        });

      });


      // LOGO SPARKLES

      gsap.to('.logo-sparkle', {
        rotate: 180,
        scale: 1.25,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.7,
      });


      // LOGO ORBITS

      gsap.to('.orbit-one', {
        rotate: 360,
        duration: 18,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.orbit-two', {
        rotate: -360,
        duration: 24,
        repeat: -1,
        ease: 'none',
      });


      // PALETTE ANIMATION

      const swatches = root.querySelectorAll('.color-swatch');

      if (swatches.length) {
        gsap.fromTo(
          swatches,
          {
            scale: 0.5,
            rotation: -45,
          },
          {
            scale: 1,
            rotation: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'back.out(2)',
            immediateRender: false,

            scrollTrigger: {
              trigger: '.palette-display',
              start: 'top 90%',
              once: true,
            },
          }
        );
      }


      // BRAND ELEMENTS ENTRANCE

      const elements = gsap.utils.toArray<HTMLElement>(
        '.brand-element'
      );

      if (elements.length) {

        gsap.fromTo(
          elements,
          {
            opacity: 0,
            scale: 0.2,
            rotation: 120,
            y: 30,
          },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            y: 0,
            duration: 1,
            stagger: 0.13,
            ease: 'elastic.out(1, 0.5)',
            immediateRender: false,

            scrollTrigger: {
              trigger: '.elements-display',
              start: 'top 90%',
              once: true,
            },

            onComplete: () => {

              elements.forEach((element, index) => {

                gsap.to(element, {
                  y: index % 2 === 0 ? -12 : 12,
                  rotation: index % 2 === 0 ? 7 : -7,
                  duration: 2 + index * 0.2,
                  repeat: -1,
                  yoyo: true,
                  ease: 'sine.inOut',
                  delay: index * 0.15,
                });

              });

            },
          }
        );

      }


      // FOOTER REVEAL

      const footerItems = root.querySelectorAll(
        '.identity-footer span'
      );

      if (footerItems.length) {
        gsap.fromTo(
          footerItems,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            immediateRender: false,

            scrollTrigger: {
              trigger: '.identity-footer',
              start: 'top 95%',
              once: true,
            },
          }
        );
      }

    }, root);

    this.animationFrameId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

  }


  // OPEN FIGMA PREVIEW

  openPreview(): void {

    if (this.isPreviewOpen) return;

    this.previousBodyOverflow = document.body.style.overflow;

    this.isPreviewOpen = true;

    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {

      const modal = this.elementRef.nativeElement.querySelector(
        '.figma-modal-content'
      );

      if (!modal) return;

      gsap.fromTo(
        modal,
        {
          opacity: 0,
          scale: 0.88,
          y: 40,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.55,
          ease: 'power3.out',
        }
      );

    });

  }


  // CLOSE FIGMA PREVIEW

  closePreview(): void {

    if (!this.isPreviewOpen) return;

    const modal = this.elementRef.nativeElement.querySelector(
      '.figma-modal-content'
    );

    if (!modal) {
      this.isPreviewOpen = false;
      document.body.style.overflow = this.previousBodyOverflow;
      return;
    }

    gsap.to(modal, {
      opacity: 0,
      scale: 0.92,
      y: 25,
      duration: 0.3,
      ease: 'power2.in',

      onComplete: () => {
        this.isPreviewOpen = false;
        document.body.style.overflow = this.previousBodyOverflow;
      },
    });

  }


  // CLOSE WHEN CLICKING OUTSIDE

  onOverlayClick(event: MouseEvent): void {

    if (event.target === event.currentTarget) {
      this.closePreview();
    }

  }


  ngOnDestroy(): void {

    document.body.style.overflow = this.previousBodyOverflow;

    if (this.animationFrameId !== undefined) {
      cancelAnimationFrame(this.animationFrameId);
    }

    this.ctx?.revert();

    ScrollTrigger.refresh();

  }

}
