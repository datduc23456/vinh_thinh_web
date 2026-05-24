import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { CompanySettingsService } from '../../services/company-settings.service';

import { StoreLogoComponent } from '../store-logo/store-logo.component';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, FormsModule, StoreLogoComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly cart = inject(CartService);
  protected readonly settings = inject(CompanySettingsService).settings;
  private readonly router = inject(Router);
  searchQuery = '';
  menuOpen = false;

  onSearch(): void {
    const query = this.searchQuery.trim();
    if (query) {
      this.router.navigate(['/'], { queryParams: { q: query } });
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}
