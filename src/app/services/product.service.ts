import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  collection,
  collectionData,
  doc,
  Firestore,
  updateDoc,
} from '@angular/fire/firestore';
import { map, catchError, of } from 'rxjs';
import { getLocalProducts } from '../data/products.seed';
import { Product, ProductCategory } from '../models/product.model';
import { isFirebaseConfigured } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly firestore = inject(Firestore);
  private readonly localProducts = getLocalProducts();

  private readonly remoteProducts = isFirebaseConfigured()
    ? toSignal(
        collectionData(collection(this.firestore, 'products'), { idField: 'id' }).pipe(
          map((docs) => docs as Product[]),
          catchError(() => of([] as Product[]))
        ),
        { initialValue: [] as Product[] }
      )
    : null;

  readonly products = computed(() => {
    const remote = this.remoteProducts?.() ?? [];
    return remote.length > 0 ? remote : this.localProducts;
  });

  readonly usingFirestore = computed(
    () => isFirebaseConfigured() && (this.remoteProducts?.()?.length ?? 0) > 0
  );

  getAll(): Product[] {
    return this.products();
  }

  getById(id: string): Product | undefined {
    return this.products().find((p) => p.id === id);
  }

  getByCategory(category: ProductCategory): Product[] {
    return this.products().filter((p) => p.category === category);
  }

  getFeatured(): Product[] {
    return this.products()
      .filter((p) => p.badge)
      .slice(0, 4);
  }

  search(query: string): Product[] {
    const q = query.toLowerCase().trim();
    const products = this.products();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.specs.some((s) => s.toLowerCase().includes(q))
    );
  }

  async updateProductImage(productId: string, imageUrl: string, imagePath: string): Promise<void> {
    if (!isFirebaseConfigured()) return;
    await updateDoc(doc(this.firestore, 'products', productId), {
      image: imageUrl,
      imagePath,
    });
  }
}
