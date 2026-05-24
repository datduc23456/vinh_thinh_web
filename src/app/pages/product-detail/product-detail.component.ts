import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { CATEGORY_LABELS } from '../../models/product.model';
import { discountPercent, formatPrice } from '../../utils/format.util';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss',
})
export class ProductDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  protected readonly cart = inject(CartService);

  protected readonly formatPrice = formatPrice;
  protected readonly discountPercent = discountPercent;
  protected readonly categoryLabels = CATEGORY_LABELS;

  readonly quantity = signal(1);

  private readonly productId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: '' }
  );

  readonly product = computed(() => {
    const id = this.productId();
    return id ? this.productService.getById(id) : undefined;
  });

  increaseQty(): void {
    const product = this.product();
    if (product && this.quantity() < product.stock) {
      this.quantity.update((q) => q + 1);
    }
  }

  decreaseQty(): void {
    if (this.quantity() > 1) {
      this.quantity.update((q) => q - 1);
    }
  }

  addToCart(): void {
    const product = this.product();
    if (product) {
      this.cart.addToCart(product, this.quantity());
    }
  }
}
