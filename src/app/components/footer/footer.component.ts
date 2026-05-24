import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompanySettingsService } from '../../services/company-settings.service';

import { StoreLogoComponent } from '../store-logo/store-logo.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, StoreLogoComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly settingsService = inject(CompanySettingsService);

  readonly year = new Date().getFullYear();
  readonly settings = this.settingsService.settings;

  phoneHref(phone: string): string {
    return 'tel:' + phone.replace(/\s+/g, '');
  }
}
