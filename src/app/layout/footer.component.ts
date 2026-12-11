import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'wave-footer', standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html'
})
export class FooterComponent { readonly year = new Date().getFullYear(); }
