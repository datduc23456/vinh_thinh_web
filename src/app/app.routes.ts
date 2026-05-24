import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { AdminLoginComponent } from './pages/admin/login/admin-login.component';
import { AdminProductsComponent } from './pages/admin/products/admin-products.component';
import { AdminOrdersComponent } from './pages/admin/orders/admin-orders.component';
import { AdminSettingsComponent } from './pages/admin/settings/admin-settings.component';
import { adminGuard, adminLoginGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'chi-tiet/:id', component: ProductDetailComponent },
  { path: 'san-pham', redirectTo: '', pathMatch: 'full' },
  { path: 'san-pham/:id', redirectTo: 'chi-tiet/:id' },
  { path: 'gio-hang', component: CartComponent },
  { path: 'admin/login', component: AdminLoginComponent, canActivate: [adminLoginGuard] },
  {
    path: 'admin/san-pham',
    component: AdminProductsComponent,
    canActivate: [adminGuard],
  },
  {
    path: 'admin/don-hang',
    component: AdminOrdersComponent,
    canActivate: [adminGuard],
  },
  {
    path: 'admin/cau-hinh',
    component: AdminSettingsComponent,
    canActivate: [adminGuard],
  },
  { path: 'admin', redirectTo: 'admin/san-pham', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
