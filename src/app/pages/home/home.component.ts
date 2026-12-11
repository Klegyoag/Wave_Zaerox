import { AfterViewInit, Component, ElementRef, inject, OnDestroy, signal, ViewChild } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { FaqToggleDirective } from '../../shared/faq-toggle.directive';
import { landingScreens } from '../../core/landing-screens';

@Component({selector:'wave-home-page',standalone:true,imports:[RouterLink,RevealDirective,FaqToggleDirective],templateUrl:'./home.component.html'})
export class HomePageComponent implements AfterViewInit, OnDestroy {
  readonly selected = signal<'audio'|'translation'>('audio');
  readonly screens = landingScreens;
  readonly bars = [8,16,28,18,38,56,31,20,47,64,39,19,30,48,22,12,27,16,8];
  @ViewChild('heroStage') private hero?: ElementRef<HTMLElement>;
  private readonly document = inject(DOCUMENT);
  private frame = 0;
  private motion?: MediaQueryList;
  private readonly update = () => {
    const w=this.document.defaultView;
    if (!w || this.frame) return;
    this.frame=w.requestAnimationFrame(()=>{
      this.frame=0;
      const el=this.hero?.nativeElement;
      if (!el) return;
      const shell=el.parentElement;
      if (!shell) return;
      const r=shell.getBoundingClientRect();
      const stageStyle=w.getComputedStyle(el);
      const sticky=stageStyle.position==='sticky';
      let raw=0;
      if (sticky) {
        // Let the hero remain in place through a longer scroll runway.
        const travel=Math.max(1,shell.offsetHeight-el.offsetHeight);
        const top=parseFloat(stageStyle.top)||0;
        raw=(top-r.top)/travel;
      } else if (w.innerWidth<=900) {
        // On stacked mobile layouts, fade only once the artwork itself
        // approaches the upper viewport, not while reading the headline.
        const art=el.querySelector<HTMLElement>('.reference-art');
        if (art) {
          const start=w.innerHeight*.35;
          const artTop=r.top+art.offsetTop;
          raw=(start-artTop)/Math.max(1,start+art.offsetHeight*.85);
        }
      } else {
        // Short desktop windows scroll normally without a pinned spacer.
        const header=this.document.querySelector<HTMLElement>('.site-header');
        const top=header?.offsetHeight||80;
        raw=(top-r.top)/Math.max(1,el.offsetHeight*.95);
      }
      // Hold the artwork at full opacity through the first 10% of travel,
      // then ease both the beginning and end of the dissolve.
      const t=Math.max(0,Math.min(1,(raw-.10)/.90));
      const progress=this.motion?.matches?0:t*t*(3-2*t);
      el.style.setProperty('--dissolve',progress.toFixed(4));
    });
  };
  ngAfterViewInit():void {
    const w=this.document.defaultView;
    if(!w)return;
    this.motion=w.matchMedia('(prefers-reduced-motion: reduce)');
    w.addEventListener('scroll',this.update,{passive:true});w.addEventListener('resize',this.update,{passive:true});
    this.motion.addEventListener('change',this.update);this.update();
  }
  ngOnDestroy():void {
    const w=this.document.defaultView;
    w?.removeEventListener('scroll',this.update);w?.removeEventListener('resize',this.update);
    this.motion?.removeEventListener('change',this.update);if(this.frame)w?.cancelAnimationFrame(this.frame);
  }
}
