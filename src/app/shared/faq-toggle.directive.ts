import { Directive, signal } from '@angular/core';

@Directive({
  selector: '[waveFaqToggle]', standalone: true,
  host: {
    '[attr.aria-expanded]': 'expanded()',
    '(click)': 'toggle()'
  }
})
export class FaqToggleDirective {
  readonly expanded = signal(false);
  toggle(): void { this.expanded.update(open => !open); }
}
