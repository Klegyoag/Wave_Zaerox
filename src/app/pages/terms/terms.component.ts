import { Component } from '@angular/core';
import { LegalNavigationDirective } from '../../shared/legal-navigation.directive';

@Component({
  selector: 'wave-terms-page',
  standalone: true,
  imports: [LegalNavigationDirective],
  templateUrl: './terms.component.html'
})
export class TermsPageComponent {
}
