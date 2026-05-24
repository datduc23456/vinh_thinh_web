import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { OrderService } from '../../../services/order.service';
import { AdminToolbarComponent } from '../../../components/admin-toolbar/admin-toolbar.component';
import { ORDER_STATUS_LABELS } from '../../../models/order.model';
import { formatFirestoreDate } from '../../../utils/date.util';
import { formatPrice } from '../../../utils/format.util';

@Component({
  selector: 'app-admin-orders',
  imports: [RouterLink, AdminToolbarComponent],
  templateUrl: './admin-orders.component.html',
  styleUrl: './admin-orders.component.scss',
})
export class AdminOrdersComponent {
  private readonly auth = inject(AuthService);
  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  readonly orders = this.orderService.orders;
  readonly statusLabels = ORDER_STATUS_LABELS;
  readonly formatPrice = formatPrice;
  readonly formatDate = formatFirestoreDate;

  expandedOrderId = signal<string | null>(null);

  toggleDetail(orderId: string): void {
    this.expandedOrderId.update((current) => (current === orderId ? null : orderId));
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }
}
