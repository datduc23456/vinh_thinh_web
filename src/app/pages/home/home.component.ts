import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product, ProductCategory } from '../../models/product.model';

@Component({
  selector: 'app-home',
  imports: [ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly productService = inject(ProductService);
  private readonly route = inject(ActivatedRoute);

  private readonly categories: ProductCategory[] = ['laptop', 'desktop', 'monitor', 'accessory'];
  readonly selectedCategory = signal<ProductCategory | 'all'>('all');
  readonly searchQuery = signal('');

  readonly products = computed(() => {
    let products: Product[] = this.productService.getAll();

    const category = this.selectedCategory();
    if (category !== 'all') {
      products = products.filter((p) => p.category === category);
    }

    const query = this.searchQuery().toLowerCase().trim();
    if (query) {
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query)
      );
    }

    return products;
  });

  constructor() {
    this.route.queryParams.subscribe((params) => {
      const category = params['category'] as ProductCategory | undefined;
      if (category && this.categories.includes(category)) {
        this.selectedCategory.set(category);
      } else {
        this.selectedCategory.set('all');
      }

      this.searchQuery.set(params['q'] ?? '');
    });
  }
}
