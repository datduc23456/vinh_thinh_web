import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { doc, docData, Firestore, setDoc } from '@angular/fire/firestore';
import { catchError, map, of } from 'rxjs';
import {
  CompanySettings,
  DEFAULT_COMPANY_SETTINGS,
} from '../models/company-settings.model';
import { isFirebaseConfigured } from '../../environments/environment';

const SETTINGS_DOC_ID = 'company';

@Injectable({ providedIn: 'root' })
export class CompanySettingsService {
  private readonly firestore = inject(Firestore);

  private readonly remoteSettings = isFirebaseConfigured()
    ? toSignal(
        docData(doc(this.firestore, 'settings', SETTINGS_DOC_ID)).pipe(
          map((data) => this.normalize(data)),
          catchError(() => of(null))
        ),
        { initialValue: null as CompanySettings | null }
      )
    : null;

  readonly settings = computed(() => this.remoteSettings?.() ?? DEFAULT_COMPANY_SETTINGS);

  readonly usingFirestore = computed(
    () => isFirebaseConfigured() && this.remoteSettings?.() != null
  );

  async saveSettings(data: CompanySettings): Promise<void> {
    if (!isFirebaseConfigured()) {
      throw new Error('Chưa cấu hình Firebase');
    }
    await setDoc(
      doc(this.firestore, 'settings', SETTINGS_DOC_ID),
      this.toFirestorePayload(data),
      { merge: true }
    );
  }

  private normalize(data: Record<string, unknown> | undefined): CompanySettings | null {
    if (!data || typeof data !== 'object') return null;
    const base = DEFAULT_COMPANY_SETTINGS;
    return {
      companyName: this.str(data['companyName'], base.companyName),
      description: this.str(data['description'], base.description),
      address: this.str(data['address'], base.address),
      phone: this.str(data['phone'], base.phone),
      email: this.str(data['email'], base.email),
      hours: this.str(data['hours'], base.hours),
      logoUrl: this.optionalStr(data['logoUrl']),
      logoPath: this.optionalStr(data['logoPath']),
    };
  }

  private str(value: unknown, fallback: string): string {
    return typeof value === 'string' && value.trim() ? value.trim() : fallback;
  }

  private optionalStr(value: unknown): string | undefined {
    return typeof value === 'string' && value.trim() ? value.trim() : undefined;
  }

  private toFirestorePayload(data: CompanySettings): Record<string, string> {
    const payload: Record<string, string> = {
      companyName: data.companyName.trim(),
      description: data.description.trim(),
      address: data.address.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      hours: data.hours.trim(),
    };
    if (data.logoUrl?.trim()) {
      payload['logoUrl'] = data.logoUrl.trim();
      if (data.logoPath?.trim()) payload['logoPath'] = data.logoPath.trim();
    } else {
      payload['logoUrl'] = '';
      payload['logoPath'] = '';
    }
    return payload;
  }
}
