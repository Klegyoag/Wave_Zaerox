import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'wave-privacy-terms-page',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './privacy-terms.component.html'
})
export class PrivacyTermsPageComponent {
}
