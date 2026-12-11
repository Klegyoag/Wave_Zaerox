import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { siteConfig } from '../../core/site.config';

@Component({
  selector: 'wave-download-page',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './download.component.html'
})
export class DownloadPageComponent {
  readonly siteConfig = siteConfig;
}
