import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'wave-about-page',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './about.component.html'
})
export class AboutPageComponent {
}
