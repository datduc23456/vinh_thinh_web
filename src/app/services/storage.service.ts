import { inject, Injectable } from '@angular/core';
import {
  deleteObject,
  getDownloadURL,
  ref,
  Storage,
  uploadBytes,
} from '@angular/fire/storage';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly storage = inject(Storage);

  async uploadProductImage(
    file: File,
    productId: string
  ): Promise<{ url: string; path: string }> {
    const path = `products/${productId}/${Date.now()}-${file.name}`;
    const storageRef = ref(this.storage, path);
    await uploadBytes(storageRef, file, { contentType: this.imageContentType(file) });
    const url = await getDownloadURL(storageRef);
    return { url, path };
  }

  async uploadCompanyLogo(file: File): Promise<{ url: string; path: string }> {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const path = `settings/logo/${Date.now()}-${safeName}`;
    const storageRef = ref(this.storage, path);
    await uploadBytes(storageRef, file, { contentType: this.imageContentType(file) });
    const url = await getDownloadURL(storageRef);
    return { url, path };
  }

  private imageContentType(file: File): string {
    if (file.type.startsWith('image/')) {
      return file.type;
    }
    const ext = file.name.split('.').pop()?.toLowerCase();
    const byExt: Record<string, string> = {
      png: 'image/png',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      webp: 'image/webp',
      gif: 'image/gif',
      svg: 'image/svg+xml',
    };
    return byExt[ext ?? ''] ?? 'image/jpeg';
  }

  async getDownloadUrl(path: string): Promise<string> {
    return getDownloadURL(ref(this.storage, path));
  }

  async deleteFile(path: string): Promise<void> {
    await deleteObject(ref(this.storage, path));
  }
}
