import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { FaqToggleDirective } from '../../shared/faq-toggle.directive';
import { signal, computed } from '@angular/core';

@Component({
  selector: 'wave-pricing-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, FaqToggleDirective],
  templateUrl: './pricing.component.html'
})
export class PricingPageComponent {
readonly payer = signal<'host' | 'split'>('host');
readonly payerHeading = computed(() => this.payer() === 'host' ? 'One host, one balance.' : 'One conversation, shared cost.');
readonly payerDescription = computed(() => this.payer() === 'host'
  ? 'The session host covers eligible translation usage from their credits. Useful for hosted events or a teacher-led group.'
  : 'Participants share eligible translation spending according to the released split options. Final split rules and payment controls are still to be confirmed.');
setPayer(value: 'host' | 'split'): void { this.payer.set(value); }
}
