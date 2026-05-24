import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { ProductService } from '../../../services/product.service';
import { AdminToolbarComponent } from '../../../components/admin-toolbar/admin-toolbar.component';
import {
  CATEGORY_LABELS,
  Product,
  ProductCategory,
} from '../../../models/product.model';
import { formatPrice } from '../../../utils/format.util';

type FormMode = 'create' | 'edit' | null;

@Component({
  selector: 'app-admin-products',
  imports: [FormsModule, RouterLink, AdminToolbarComponent],
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.scss',
})
export class AdminProductsComponent {
  private readonly auth = inject(AuthService);
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);

  readonly products = this.productService.products;
  readonly categoryLabels = CATEGORY_LABELS;
  readonly categories: ProductCategory[] = ['laptop', 'desktop', 'monitor', 'accessory'];
  readonly formatPrice = formatPrice;

  formMode = signal<FormMode>(null);
  editingId = signal<string | null>(null);
  saving = signal(false);
  message = signal('');
  error = signal('');

  form = this.emptyForm();

  openCreate(): void {
    this.formMode.set('create');
    this.editingId.set(null);
    this.form = this.emptyForm();
    this.clearAlerts();
  }

  openEdit(product: Product): void {
    this.formMode.set('edit');
    this.editingId.set(product.id);
    this.form = {
      customId: product.id,
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice ?? null,
      image: product.image,
      specsText: product.specs.join('\n'),
      description: product.description,
      rating: product.rating,
      reviewCount: product.reviewCount,
      stock: product.stock,
      badge: product.badge ?? '',
    };
    this.clearAlerts();
  }

  closeForm(): void {
    this.formMode.set(null);
    this.editingId.set(null);
    this.clearAlerts();
  }

  async save(): Promise<void> {
    this.clearAlerts();
    const data = this.buildProductData();
    if (!data) return;

    this.saving.set(true);
    try {
      if (this.formMode() === 'create') {
        const id = await this.productService.createProduct(data, this.form.customId.trim() || undefined);
        this.message.set(`Đã thêm sản phẩm (ID: ${id})`);
      } else {
        const id = this.editingId();
        if (!id) return;
        await this.productService.updateProduct(id, data);
        this.message.set('Đã cập nhật sản phẩm');
      }
      this.closeForm();
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Lưu thất bại');
    } finally {
      this.saving.set(false);
    }
  }

  async remove(product: Product): Promise<void> {
    if (!confirm(`Xóa sản phẩm "${product.name}"?`)) return;

    this.clearAlerts();
    this.saving.set(true);
    try {
      await this.productService.deleteProduct(product.id);
      this.message.set('Đã xóa sản phẩm');
      if (this.editingId() === product.id) {
        this.closeForm();
      }
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Xóa thất bại');
    } finally {
      this.saving.set(false);
    }
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }

  private buildProductData(): Omit<Product, 'id'> | null {
    const name = this.form.name.trim();
    const brand = this.form.brand.trim();
    const image = this.form.image.trim();
    const description = this.form.description.trim();

    if (!name || !brand || !image || !description) {
      this.error.set('Vui lòng điền đầy đủ các trường bắt buộc');
      return null;
    }

    const specs = this.form.specsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    if (specs.length === 0) {
      this.error.set('Nhập ít nhất một thông số (mỗi dòng một mục)');
      return null;
    }

    return {
      name,
      brand,
      category: this.form.category,
      price: Number(this.form.price),
      originalPrice: this.form.originalPrice ? Number(this.form.originalPrice) : undefined,
      image,
      specs,
      description,
      rating: Number(this.form.rating),
      reviewCount: Number(this.form.reviewCount),
      stock: Number(this.form.stock),
      badge: this.form.badge.trim() || undefined,
    };
  }

  private emptyForm() {
    return {
      customId: '',
      name: '',
      brand: '',
      category: 'laptop' as ProductCategory,
      price: 0,
      originalPrice: null as number | null,
      image: '',
      specsText: '',
      description: '',
      rating: 5,
      reviewCount: 0,
      stock: 0,
      badge: '',
    };
  }

  private clearAlerts(): void {
    this.message.set('');
    this.error.set('');
  }
}
