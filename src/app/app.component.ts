import { Component, DestroyRef, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HeaderComponent } from './layout/header.component';
import { FooterComponent } from './layout/footer.component';
import { siteConfig } from './core/site.config';

@Component({
  selector: 'wave-app', standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.updateMetadata());
  }

  private updateMetadata(): void {
    let snapshot = this.router.routerState.snapshot.root;
    while (snapshot.firstChild) snapshot = snapshot.firstChild;
    const title = snapshot.title ?? 'Wave — One voice. Every device.';
    const description = (snapshot.data['description'] as string) ?? 'Wave by ZAEROX.';
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    const draft = snapshot.data['noIndex'] === true || ['privacy','terms'].includes(snapshot.routeConfig?.path ?? '');
    this.meta.updateTag({ name: 'robots', content: draft ? 'noindex, follow' : 'index, follow' });
    const oldCanonical = this.document.querySelector('link[rel="canonical"]');
    oldCanonical?.remove();
    if (siteConfig.canonicalOrigin) {
      const canonical = this.document.createElement('link');
      canonical.setAttribute('rel','canonical');
      canonical.setAttribute('href', siteConfig.canonicalOrigin.replace(/\/$/, '') + this.router.url.split(/[?#]/)[0]);
      this.document.head.appendChild(canonical);
    }
  }
}
