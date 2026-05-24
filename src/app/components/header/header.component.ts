import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly cart = inject(CartService);
  private readonly router = inject(Router);
  searchQuery = '';
  menuOpen = false;

  onSearch(): void {
    const query = this.searchQuery.trim();
    if (query) {
      this.router.navigate(['/san-pham'], { queryParams: { q: query } });
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}
