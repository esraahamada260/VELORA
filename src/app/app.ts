import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './features/navbar/navbar';
import { Hero } from './features/hero/hero';
import { Products } from './features/products/products';
import { BrandStory } from './features/brand-story/brand-story';
import { BrandIdentity } from './features/brand-identity/brand-identity';
import { PackagingDesign } from './features/packaging-design/packaging-design';
import { Footer } from './features/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Hero, Products, BrandStory, BrandIdentity, PackagingDesign, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('velora');
}
