import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CATEGORY_LABELS, Product, ProductCategory } from '../../models/product.model';

@Component({
  selector: 'app-products',
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  private readonly productService = inject(ProductService);
  private readonly route = inject(ActivatedRoute);

  readonly categoryLabels = CATEGORY_LABELS;
  readonly categories: ProductCategory[] = ['laptop', 'desktop', 'monitor', 'accessory'];

  readonly selectedCategory = signal<ProductCategory | 'all'>('all');
  readonly searchQuery = signal('');
  readonly sortBy = signal<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');

  readonly filteredProducts = computed(() => {
    let products: Product[] = this.productService.products();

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

    const sort = this.sortBy();
    if (sort === 'price-asc') {
      products = [...products].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      products = [...products].sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      products = [...products].sort((a, b) => b.rating - a.rating);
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

      if (params['q']) {
        this.searchQuery.set(params['q']);
      }
    });
  }

  selectCategory(category: ProductCategory | 'all'): void {
    this.selectedCategory.set(category);
  }

  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as
      | 'default'
      | 'price-asc'
      | 'price-desc'
      | 'rating';
    this.sortBy.set(value);
  }
}
