import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CartComponent } from './pages/cart/cart.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'san-pham', component: ProductsComponent },
  { path: 'san-pham/:id', component: ProductDetailComponent },
  { path: 'gio-hang', component: CartComponent },
  { path: '**', redirectTo: '' },
];
