import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { AuthService } from './auth.service';
import { LoginResponseDto } from '../dto/login-response.dto';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    service = TestBed.inject(AuthService);
  });

  afterEach(() => {
    service.logout();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('saves, restores and clears the session', () => {
    const response: LoginResponseDto = {
      id: 'token-123', userId: 7, ttl: 60, created: new Date(),
    };
    service.saveSession(response, 'user@example.com');

    expect(service.authenticated()).toBeTrue();
    expect(service.userId()).toBe(7);
    expect(service.email()).toBe('user@example.com');
    expect(localStorage.getItem('token')).toBe('token-123');

    const restored = TestBed.runInInjectionContext(() => new AuthService());
    expect(restored.isAuthenticated()).toBeTrue();
    expect(restored.userId()).toBe(7);
    expect(restored.email()).toBe('user@example.com');

    restored.logout();
    expect(restored.authenticated()).toBeFalse();
    expect(restored.userId()).toBeNull();
    expect(restored.email()).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('rejects an expired session on reload', () => {
    localStorage.setItem('token', 'expired-token');
    localStorage.setItem('userId', '7');
    localStorage.setItem('email', 'user@example.com');
    localStorage.setItem('tokenExpiresAt', String(Date.now() - 1));

    const restored = TestBed.runInInjectionContext(() => new AuthService());
    expect(restored.isAuthenticated()).toBeFalse();
    expect(localStorage.getItem('token')).toBeNull();
  });
});
