import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { discountPercent, formatPrice } from '../../utils/format.util';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  readonly product = input.required<Product>();

  protected readonly cart = inject(CartService);
  protected readonly formatPrice = formatPrice;
  protected readonly discountPercent = discountPercent;

  addToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cart.addToCart(this.product());
  }
}
