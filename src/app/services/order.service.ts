import { inject, Injectable } from '@angular/core';
import { addDoc, collection, Firestore, serverTimestamp } from '@angular/fire/firestore';
import { CartItem } from '../models/product.model';
import { isFirebaseConfigured } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly firestore = inject(Firestore);

  async createOrder(items: CartItem[], total: number): Promise<string | null> {
    if (!isFirebaseConfigured()) return null;

    const docRef = await addDoc(collection(this.firestore, 'orders'), {
      items: items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        image: item.product.image,
      })),
      total,
      status: 'pending',
      createdAt: serverTimestamp(),
    });

    return docRef.id;
  }
}
