import { Injectable, inject, signal } from '@angular/core';
import { CredentialsDto } from '../dto/credentials.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { HttpClient } from '@angular/common/http';
import { API } from '../../../config/api.config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private storage = typeof localStorage !== 'undefined' ? localStorage : null;
  private expiresAt = Number(this.storage?.getItem('tokenExpiresAt'));
  private validStoredSession = !!this.storage?.getItem('token') &&
    this.expiresAt > Date.now() &&
    this.storage?.getItem('userId') !== null &&
    Number.isFinite(Number(this.storage?.getItem('userId'))) &&
    !!this.storage?.getItem('email');
  private expiryTimer: ReturnType<typeof setTimeout> | null = null;

  private readonly _authenticated = signal(this.validStoredSession);

  readonly authenticated = this._authenticated.asReadonly();

  private readonly _userId = signal<number| null>(
    this.validStoredSession ? Number(this.storage?.getItem('userId')) : null
  );
  readonly userId =this._userId.asReadonly();

  private readonly _email = signal<string | null>(
    this.validStoredSession ? this.storage?.getItem('email') ?? null : null
  );
  readonly email = this._email.asReadonly();

  constructor() {
    if (this.storage?.getItem('token') && !this.validStoredSession) {
      this.logout();
    } else if (this.validStoredSession) {
      this.scheduleExpiry(this.expiresAt);
    }
  }

  login(credentials: CredentialsDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(API.login, credentials);
  }

  saveSession(response: LoginResponseDto, email: string): void{
    const expiresAt = new Date(response.created).getTime() + response.ttl * 1000;
    if (!response.id || !Number.isFinite(response.userId) ||
        !Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
      this.logout();
      return;
    }
    this.storage?.setItem('token',response.id);
    this.storage?.setItem('userId', String(response.userId));
    this.storage?.setItem('email',email);
    this.storage?.setItem('tokenExpiresAt', String(expiresAt));

    this._authenticated.set(true);
    this._userId.set(response.userId);
    this._email.set(email);
    this.scheduleExpiry(expiresAt);
  }

  isAuthenticated(): boolean {
    if (this.authenticated() &&
        (!this.storage?.getItem('token') ||
         !(Number(this.storage?.getItem('tokenExpiresAt')) > Date.now()))) {
      this.logout();
    }
    return this.authenticated();
  }

  logout(): void {
    this.storage?.removeItem('token');
    this.storage?.removeItem('userId');
    this.storage?.removeItem('email');
    this.storage?.removeItem('tokenExpiresAt');

    if (this.expiryTimer) clearTimeout(this.expiryTimer);

    this._authenticated.set(false);
    this._userId.set(null);
    this._email.set(null);
  }

  private scheduleExpiry(expiresAt: number): void {
    if (this.expiryTimer) clearTimeout(this.expiryTimer);
    const delay = Math.max(0, Math.min(expiresAt - Date.now(), 2_147_483_647));
    this.expiryTimer = setTimeout(() => {
      if (Date.now() >= expiresAt) this.logout();
      else this.scheduleExpiry(expiresAt);
    }, delay);
  }
}
