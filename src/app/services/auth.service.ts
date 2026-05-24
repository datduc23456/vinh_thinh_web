import { Injectable, signal } from '@angular/core';

const ADMIN_USERNAME = 'vinh-thinh-web';
const ADMIN_PASSWORD = 'vinhthinh@2026';
const SESSION_KEY = 'admin_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly loggedIn = signal(this.hasSession());

  readonly isAdmin = this.loggedIn.asReadonly();

  login(username: string, password: string): boolean {
    const ok =
      username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD;
    if (ok) {
      sessionStorage.setItem(SESSION_KEY, '1');
      this.loggedIn.set(true);
    }
    return ok;
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.loggedIn.set(false);
  }

  private hasSession(): boolean {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  }
}
