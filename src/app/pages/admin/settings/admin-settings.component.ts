import { Component, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { CompanySettingsService } from '../../../services/company-settings.service';
import { StorageService } from '../../../services/storage.service';
import { AdminToolbarComponent } from '../../../components/admin-toolbar/admin-toolbar.component';
import {
  CompanySettings,
  DEFAULT_COMPANY_SETTINGS,
} from '../../../models/company-settings.model';
import { firebaseErrorMessage } from '../../../utils/firebase-error.util';
import { isFirebaseConfigured } from '../../../../environments/environment';

const MAX_LOGO_BYTES = 2 * 1024 * 1024;

@Component({
  selector: 'app-admin-settings',
  imports: [FormsModule, RouterLink, AdminToolbarComponent],
  templateUrl: './admin-settings.component.html',
  styleUrl: './admin-settings.component.scss',
})
export class AdminSettingsComponent {
  private readonly auth = inject(AuthService);
  private readonly settingsService = inject(CompanySettingsService);
  private readonly storage = inject(StorageService);
  private readonly router = inject(Router);

  readonly saving = signal(false);
  readonly message = signal('');
  readonly error = signal('');
  readonly logoPreview = signal<string | null>(null);

  private pendingLogoFile: File | null = null;
  private removeLogo = false;
  private previewObjectUrl: string | null = null;

  form: CompanySettings = { ...DEFAULT_COMPANY_SETTINGS };

  constructor() {
    this.form = { ...this.settingsService.settings() };
    effect(() => {
      if (this.settingsService.usingFirestore() && !this.saving()) {
        this.form = { ...this.settingsService.settings() };
        this.clearLogoPending();
      }
    });
  }

  get logoDisplayUrl(): string | null {
    return this.logoPreview() ?? this.form.logoUrl ?? null;
  }

  onLogoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    this.clearAlerts();
    if (!file.type.startsWith('image/')) {
      this.error.set('Chỉ chấp nhận file ảnh (PNG, JPG, WEBP...)');
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      this.error.set('Logo tối đa 2MB');
      return;
    }

    this.revokePreviewUrl();
    this.pendingLogoFile = file;
    this.removeLogo = false;
    this.previewObjectUrl = URL.createObjectURL(file);
    this.logoPreview.set(this.previewObjectUrl);
  }

  clearLogo(): void {
    this.clearLogoPending();
    this.form.logoUrl = undefined;
    this.form.logoPath = undefined;
    this.removeLogo = true;
    this.clearAlerts();
  }

  async onSubmit(): Promise<void> {
    this.clearAlerts();
    if (!this.form.companyName.trim()) {
      this.error.set('Vui lòng nhập tên công ty');
      return;
    }
    if (!isFirebaseConfigured()) {
      this.error.set('Chưa cấu hình Firebase trong environment.');
      return;
    }

    this.saving.set(true);
    const payload: CompanySettings = { ...this.form };
    const oldLogoPath = this.settingsService.settings().logoPath;

    try {
      if (this.pendingLogoFile) {
        try {
          const { url, path } = await this.storage.uploadCompanyLogo(this.pendingLogoFile);
          payload.logoUrl = url;
          payload.logoPath = path;
          if (oldLogoPath && oldLogoPath !== path) {
            await this.storage.deleteFile(oldLogoPath).catch(() => undefined);
          }
        } catch (err) {
          console.error('Logo upload failed', err);
          this.error.set(`Upload logo thất bại: ${firebaseErrorMessage(err)}`);
          return;
        }
      } else if (this.removeLogo) {
        payload.logoUrl = undefined;
        payload.logoPath = undefined;
        if (oldLogoPath) {
          await this.storage.deleteFile(oldLogoPath).catch(() => undefined);
        }
      }

      await this.settingsService.saveSettings(payload);
      this.form = { ...payload };
      this.clearLogoPending();
      this.message.set('Đã lưu thông tin cửa hàng.');
    } catch (err) {
      console.error('Save settings failed', err);
      this.error.set(`Lưu Firestore thất bại: ${firebaseErrorMessage(err)}`);
    } finally {
      this.saving.set(false);
    }
  }

  resetForm(): void {
    this.form = { ...this.settingsService.settings() };
    this.clearLogoPending();
    this.clearAlerts();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }

  private clearLogoPending(): void {
    this.pendingLogoFile = null;
    this.removeLogo = false;
    this.revokePreviewUrl();
    this.logoPreview.set(null);
  }

  private revokePreviewUrl(): void {
    if (this.previewObjectUrl) {
      URL.revokeObjectURL(this.previewObjectUrl);
      this.previewObjectUrl = null;
    }
  }

  private clearAlerts(): void {
    this.message.set('');
    this.error.set('');
  }
}
