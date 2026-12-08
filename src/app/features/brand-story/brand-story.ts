import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy
} from '@angular/core';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  imports: [],
  selector: 'app-brand-story',
  styleUrl: './brand-story.scss',
  templateUrl: './brand-story.html',
})
export class BrandStory implements AfterViewInit, OnDestroy {

  private ctx!: gsap.Context;

  isFlipped = false;

  constructor(private el: ElementRef<HTMLElement>) {}

  toggleCard(): void {
    this.isFlipped = !this.isFlipped;
  }

  ngAfterViewInit(): void {

    this.ctx = gsap.context(() => {

      const heading = gsap.utils.toArray<HTMLElement>(
        '.story-heading > *'
      );

      gsap.from(heading, {
        opacity: 0,
        y: 35,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.story-heading',
          start: 'top 85%',
          once: true
        }
      });

      gsap.from('.business-card-showcase', {
        opacity: 0,
        y: 70,
        scale: 0.94,
        duration: 1.2,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.business-card-showcase',
          start: 'top 85%',
          once: true
        }
      });

      gsap.from('.story-footer', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: '.story-footer',
          start: 'top 95%',
          once: true
        }
      });

    }, this.el.nativeElement);

  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }

}
