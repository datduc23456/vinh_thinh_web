import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.scss',
})
export class AdminLoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  username = '';
  password = '';
  error = signal('');

  onSubmit(): void {
    this.error.set('');
    if (this.auth.login(this.username, this.password)) {
      this.router.navigate(['/admin/san-pham']);
      return;
    }
    this.error.set('Sai tên đăng nhập hoặc mật khẩu');
  }
}
