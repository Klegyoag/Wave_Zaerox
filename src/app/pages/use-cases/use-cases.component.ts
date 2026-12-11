import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { nextTabIndex } from '../../shared/tab-keyboard';
import { signal } from '@angular/core';

@Component({
  selector: 'wave-use-cases-page',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './use-cases.component.html'
})
export class UseCasesPageComponent {
readonly activeCase = signal<'class' | 'tour' | 'event' | 'team'>('class');
selectTab(value: 'class' | 'tour' | 'event' | 'team'): void { this.activeCase.set(value); }
onTabKey(event: KeyboardEvent, current: string): void {
  const names = ['class','tour','event','team'] as const;
  const index = names.indexOf(current as typeof names[number]);
  const next = nextTabIndex(event.key, index, names.length);
  if (next < 0) return;
  event.preventDefault(); this.activeCase.set(names[next]);
  (document.getElementById(`case-tab-${names[next]}`) as HTMLButtonElement | null)?.focus();
}
}
