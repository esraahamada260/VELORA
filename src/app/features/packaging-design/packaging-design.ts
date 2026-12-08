import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
} from '@angular/core';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-packaging-design',
  imports: [],
  templateUrl: './packaging-design.html',
  styleUrl: './packaging-design.scss',
})
export class PackagingDesign implements AfterViewInit, OnDestroy {

  private ctx?: gsap.Context;
  private animationFrameId?: number;

  private cleanups: (() => void)[] = [];

  ngAfterViewInit(): void {

    const root = this.elementRef.nativeElement;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return;

    this.ctx = gsap.context(() => {

      // =================================
      // HEADING INTRO
      // =================================

      gsap.fromTo(
        '.packaging-heading > *',
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: .15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.packaging-heading',
            start: 'top 85%',
            once: true,
          },
        }
      );


      // =================================
      // HERO IMAGE REVEAL
      // =================================

      gsap.fromTo(
        '.hero-image-wrap',
        {
          opacity: 0,
          scale: .82,
          rotate: -4,
          y: 100,
        },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          y: 0,
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.packaging-hero',
            start: 'top 80%',
            once: true,
          },
        }
      );


      // =================================
      // FLOATING STICKERS
      // =================================

      gsap.to('.hero-sticker', {
        y: -15,
        rotate: 8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: .5,
      });


      // =================================
      // BACKGROUND DECORATIONS
      // =================================

      gsap.to('.sparkle-one', {
        rotation: 180,
        scale: 1.3,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.sparkle-two', {
        rotation: -180,
        scale: 1.2,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });


      // =================================
      // HERO PARALLAX
      // =================================

      gsap.to('.hero-image-wrap img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.packaging-hero',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });


      // =================================
      // COLLECTION INTRO
      // =================================

      gsap.fromTo(
        '.collection-intro > *',
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: .2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.collection-intro',
            start: 'top 85%',
            once: true,
          },
        }
      );


      // =================================
      // PRODUCT CARDS
      // =================================

      const products = gsap.utils.toArray<HTMLElement>(
        '.product-item'
      );

      products.forEach((product, index) => {

        gsap.fromTo(
          product,
          {
            opacity: 0,
            y: 100,
            rotate: index % 2 === 0 ? -5 : 5,
            scale: .9,
          },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            scale: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: product,
              start: 'top 90%',
              once: true,
            },
          }
        );

      });


      // =================================
      // PRODUCT IMAGE PARALLAX
      // =================================

      gsap.utils.toArray<HTMLElement>(
        '.product-image img'
      ).forEach((image) => {

        gsap.fromTo(
          image,
          {
            yPercent: -5,
          },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );

      });


      // =================================
      // DETAILS HEADING
      // =================================

      gsap.fromTo(
        '.details-heading > *',
        {
          opacity: 0,
          x: -70,
        },
        {
          opacity: 1,
          x: 0,
          duration: .9,
          stagger: .15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.details-heading',
            start: 'top 85%',
            once: true,
          },
        }
      );


      // =================================
      // DETAILS GALLERY
      // =================================

      const detailCards = gsap.utils.toArray<HTMLElement>(
        '.detail-image'
      );

      gsap.fromTo(
        detailCards,
        {
          opacity: 0,
          y: 90,
          scale: .88,
          rotate: 4,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 1,
          stagger: .2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.details-gallery',
            start: 'top 85%',
            once: true,
          },
        }
      );


      // =================================
      // DETAILS PARALLAX
      // =================================

      gsap.to('.detail-one img', {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: '.details-gallery',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });


      // =================================
      // FOOTER REVEAL
      // =================================

      gsap.fromTo(
        '.packaging-footer span',
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: .8,
          stagger: .2,
          scrollTrigger: {
            trigger: '.packaging-footer',
            start: 'top 95%',
            once: true,
          },
        }
      );

    }, root);


    // =================================
    // 3D MOUSE TILT
    // =================================

    const canHover = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;

    if (canHover) {

      const cards = root.querySelectorAll<HTMLElement>(
        '.tilt-card'
      );

      cards.forEach((card) => {

        const handleMove = (event: MouseEvent) => {

          const rect = card.getBoundingClientRect();

          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;

          const rotateY = ((x / rect.width) - .5) * 9;
          const rotateX = ((y / rect.height) - .5) * -9;

          gsap.to(card, {
            rotateX,
            rotateY,
            transformPerspective: 900,
            duration: .35,
            ease: 'power2.out',
          });

        };

        const handleLeave = () => {

          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: .7,
            ease: 'elastic.out(1, .5)',
          });

        };

        card.addEventListener('mousemove', handleMove);
        card.addEventListener('mouseleave', handleLeave);

        this.cleanups.push(() => {
          card.removeEventListener('mousemove', handleMove);
          card.removeEventListener('mouseleave', handleLeave);
        });

      });

    }


    this.animationFrameId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

  }


  constructor(
    private elementRef: ElementRef<HTMLElement>
  ) {}


  ngOnDestroy(): void {

    this.cleanups.forEach(cleanup => cleanup());

    if (this.animationFrameId !== undefined) {
      cancelAnimationFrame(this.animationFrameId);
    }

    this.ctx?.revert();

    ScrollTrigger.refresh();

  }

}
