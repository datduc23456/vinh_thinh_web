import { inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  addDoc,
  collection,
  collectionData,
  Firestore,
  orderBy,
  query,
  serverTimestamp,
} from '@angular/fire/firestore';
import { map, catchError, of } from 'rxjs';
import { CartItem } from '../models/product.model';
import { CustomerInfo, Order } from '../models/order.model';
import { isFirebaseConfigured } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly firestore = inject(Firestore);

  private readonly orders$ = isFirebaseConfigured()
    ? collectionData(
        query(collection(this.firestore, 'orders'), orderBy('createdAt', 'desc')),
        { idField: 'id' }
      ).pipe(
        map((docs) => docs as Order[]),
        catchError(() => of([] as Order[]))
      )
    : of([] as Order[]);

  readonly orders = toSignal(this.orders$, { initialValue: [] as Order[] });

  async createOrder(
    items: CartItem[],
    total: number,
    customer: CustomerInfo
  ): Promise<string | null> {
    if (!isFirebaseConfigured()) return null;

    const docRef = await addDoc(collection(this.firestore, 'orders'), {
      customer: {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
      },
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
