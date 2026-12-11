import { Component } from '@angular/core';
import { LegalNavigationDirective } from '../../shared/legal-navigation.directive';

@Component({
  selector: 'wave-privacy-page',
  standalone: true,
  imports: [LegalNavigationDirective],
  templateUrl: './privacy.component.html'
})
export class PrivacyPageComponent {
}
