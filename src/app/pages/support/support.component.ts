import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { FaqToggleDirective } from '../../shared/faq-toggle.directive';
import { signal, computed } from '@angular/core';
import { FAQ_SEARCH_DATA } from '../../core/faq-data';

@Component({
  selector: 'wave-support-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, FaqToggleDirective],
  templateUrl: './support.component.html'
})
export class SupportPageComponent {
readonly searchTerm = signal('');
readonly category = signal('All');
readonly visibleCount = computed(() => FAQ_SEARCH_DATA.filter(row => this.matchesFaq(row.category,row.text)).length);
matchesFaq(category: string, text: string): boolean {
  const query = this.searchTerm().toLowerCase().trim();
  return (this.category() === 'All' || this.category() === category) && text.toLowerCase().includes(query);
}
onSearch(event: Event): void { this.searchTerm.set((event.target as HTMLInputElement).value); }
setFilter(category: string): void { this.category.set(category); }
chooseCategory(category: string): void { this.setFilter(category); document.getElementById('faq-filters')?.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }
}
