import { Component, inject, input } from '@angular/core';
import { CompanySettingsService } from '../../services/company-settings.service';

@Component({
  selector: 'app-store-logo',
  template: `
    @if (settings().logoUrl) {
      <img
        [src]="settings().logoUrl"
        [alt]="settings().companyName"
        class="store-logo__img"
        [class.store-logo__img--lg]="size() === 'lg'"
      />
    } @else {
      <span class="store-logo__icon" [class.store-logo__icon--lg]="size() === 'lg'" aria-hidden="true"
        >💻</span
      >
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
    }

    .store-logo__img {
      height: 32px;
      width: auto;
      max-width: 140px;
      object-fit: contain;
      display: block;
    }

    .store-logo__img--lg {
      height: 44px;
      max-width: 180px;
    }

    .store-logo__icon {
      font-size: 1.5rem;
      line-height: 1;
    }

    .store-logo__icon--lg {
      font-size: 1.75rem;
    }
  `,
})
export class StoreLogoComponent {
  private readonly settingsService = inject(CompanySettingsService);

  readonly size = input<'sm' | 'lg'>('sm');
  readonly settings = this.settingsService.settings;
}
