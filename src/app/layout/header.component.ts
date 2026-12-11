import { Component, HostListener, inject, OnDestroy, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'wave-header', standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html'
})
export class HeaderComponent implements OnDestroy {
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly navSub: Subscription;

  constructor() {
    this.navSub = this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => { this.closeMenu(); });
  }
  @HostListener('window:scroll') onScroll(): void {
    this.scrolled.set(this.document.defaultView ? this.document.defaultView.scrollY > 22 : false);
  }
  @HostListener('window:resize') onResize(): void {
    if ((this.document.defaultView?.innerWidth ?? 0) > 900) this.closeMenu();
  }
  @HostListener('document:keydown.escape') onEscape(): void { this.closeMenu(); }
  toggleMenu(): void {
    this.menuOpen.update(v => !v);
    this.document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
  }
  closeMenu(): void { this.menuOpen.set(false); this.document.body.style.overflow = ''; }
  ngOnDestroy(): void { this.navSub.unsubscribe(); this.closeMenu(); }
}
