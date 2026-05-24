import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-toolbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-toolbar.component.html',
  styleUrl: './admin-toolbar.component.scss',
})
export class AdminToolbarComponent {
  readonly title = input.required<string>();
  readonly description = input<string>('');
}
