import { AfterViewInit, Directive, ElementRef, inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({ selector: '[waveLegalNavigation]', standalone: true })
export class LegalNavigationDirective implements AfterViewInit, OnDestroy {
  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly platform = inject(PLATFORM_ID);
  private frame = 0;
  private links: HTMLAnchorElement[] = [];
  private sections: HTMLElement[] = [];
  private readonly update = () => {
    if (this.frame) return;
    this.frame = window.requestAnimationFrame(() => {
      this.frame = 0;
      const threshold = (document.querySelector('.site-header')?.getBoundingClientRect().height || 80) + 65;
      let current = this.sections[0];
      for (const section of this.sections) if (section.getBoundingClientRect().top <= threshold) current = section;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = this.sections.at(-1) || current;
      for (const link of this.links) {
        const active = link.getAttribute('href') === '#' + current?.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
      }
    });
  };
  private readonly navigate = (event: MouseEvent) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('.legal-toc a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const section = this.sections.find(s => '#' + s.id === link.getAttribute('href'));
    if (!section) return;
    event.preventDefault();
    window.history.replaceState(window.history.state,'',window.location.pathname + window.location.search + '#' + section.id);
    section.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  };
  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platform)) return;
    const el: HTMLElement = this.element.nativeElement;
    this.links = Array.from(el.querySelectorAll<HTMLAnchorElement>('.legal-toc a'));
    this.sections = Array.from(el.querySelectorAll<HTMLElement>('.legal-content section[id]'));
    el.addEventListener('click', this.navigate);
    window.addEventListener('scroll',this.update,{passive:true}); window.addEventListener('resize',this.update,{passive:true}); this.update();
  }
  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platform)) return;
    this.element.nativeElement.removeEventListener('click',this.navigate);
    window.removeEventListener('scroll',this.update);window.removeEventListener('resize',this.update);
    if(this.frame)window.cancelAnimationFrame(this.frame);
  }
}
