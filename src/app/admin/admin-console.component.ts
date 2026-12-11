import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/** Hosts the same dependency-free console used by the offline preview. No production authentication. */
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<iframe class="wave-console-frame" [src]="consoleUrl" title="WAVE operations console" referrerpolicy="no-referrer"></iframe>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminConsoleComponent {
  readonly consoleUrl: SafeResourceUrl;
  constructor(sanitizer: DomSanitizer) {
    const slug = window.location.pathname.split('/').filter(Boolean)[1] || 'overview';
    this.consoleUrl = sanitizer.bypassSecurityTrustResourceUrl('/assets/wave-console/index.html?page=' + encodeURIComponent(slug));
  }
}
