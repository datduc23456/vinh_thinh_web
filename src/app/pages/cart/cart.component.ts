import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { formatPrice } from '../../utils/format.util';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent {
  protected readonly cart = inject(CartService);
  private readonly orderService = inject(OrderService);
  protected readonly formatPrice = formatPrice;

  checkoutLoading = false;

  async checkout(): Promise<void> {
    if (this.cart.cartItems().length === 0) return;

    this.checkoutLoading = true;
    try {
      const orderId = await this.orderService.createOrder(
        this.cart.cartItems(),
        this.cart.totalPrice()
      );
      const message = orderId
        ? `Cảm ơn bạn! Đơn hàng #${orderId.slice(0, 8)} đã được lưu vào Firebase.`
        : 'Cảm ơn bạn đã đặt hàng! (Demo - chưa cấu hình Firebase)';
      alert(message);
      this.cart.clearCart();
    } finally {
      this.checkoutLoading = false;
    }
  }
}
