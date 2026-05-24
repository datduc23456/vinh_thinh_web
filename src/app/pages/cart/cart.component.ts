import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { formatPrice } from '../../utils/format.util';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent {
  protected readonly cart = inject(CartService);
  private readonly orderService = inject(OrderService);
  protected readonly formatPrice = formatPrice;

  showCheckoutForm = signal(false);
  checkoutLoading = signal(false);
  checkoutError = signal('');

  customerName = '';
  customerPhone = '';
  customerAddress = '';

  startCheckout(): void {
    this.checkoutError.set('');
    this.showCheckoutForm.set(true);
  }

  cancelCheckout(): void {
    this.showCheckoutForm.set(false);
    this.checkoutError.set('');
  }

  async confirmCheckout(): Promise<void> {
    if (this.cart.cartItems().length === 0) return;

    const name = this.customerName.trim();
    const phone = this.customerPhone.trim();
    const address = this.customerAddress.trim();

    if (!name || !phone || !address) {
      this.checkoutError.set('Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ');
      return;
    }

    if (!/^0\d{9,10}$/.test(phone.replace(/\s/g, ''))) {
      this.checkoutError.set('Số điện thoại không hợp lệ (vd: 0901234567)');
      return;
    }

    this.checkoutLoading.set(true);
    this.checkoutError.set('');

    try {
      const orderId = await this.orderService.createOrder(
        this.cart.cartItems(),
        this.cart.totalPrice(),
        { name, phone, address }
      );
      const message = orderId
        ? `Cảm ơn ${name}! Đơn hàng #${orderId.slice(0, 8)} đã được ghi nhận.`
        : `Cảm ơn ${name}! Đơn hàng đã được ghi nhận. (Demo - chưa cấu hình Firebase)`;
      alert(message);
      this.cart.clearCart();
      this.showCheckoutForm.set(false);
      this.customerName = '';
      this.customerPhone = '';
      this.customerAddress = '';
    } catch {
      this.checkoutError.set('Đặt hàng thất bại. Vui lòng thử lại.');
    } finally {
      this.checkoutLoading.set(false);
    }
  }
}
