import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { nextTabIndex } from '../../shared/tab-keyboard';
import { ActivatedRoute } from '@angular/router';
import { inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'wave-product-page',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './product.component.html'
})
export class ProductPageComponent {
readonly activeFeature = signal<'audio' | 'translation'>('audio');
private readonly route = inject(ActivatedRoute);
constructor() {
  this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
    const feature = params.get('feature');
    if (feature === 'audio' || feature === 'translation') this.activeFeature.set(feature);
  });
}
selectTab(value: 'audio' | 'translation'): void { this.activeFeature.set(value); }
onTabKey(event: KeyboardEvent, current: string): void {
  const names = ['audio','translation'] as const;
  const index = names.indexOf(current as typeof names[number]);
  const next = nextTabIndex(event.key, index, names.length);
  if (next < 0) return;
  event.preventDefault(); this.activeFeature.set(names[next]);
  (document.getElementById(`feature-tab-${names[next]}`) as HTMLButtonElement | null)?.focus();
}
}
