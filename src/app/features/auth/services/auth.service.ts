import { HttpClient } from '@angular/common/http';
import { effect, inject, PLATFORM_ID, Service, signal } from '@angular/core';
import { environment } from '../../../../environments/environment.development.js';
import type { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import type { User } from '../../acount/models/user.interface.js';

@Service()
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(this.pLATFORM_ID);
  tokenKey = 'token';
  userKey = 'user';

  isLoggedIn = signal<boolean>(this.hasToken());
  user = signal<User | null>(this.readInitialUser());

  constructor() {
    effect(() => {
      if (!this.isBrowser) {
        return;
      }
      const currentUser = this.user();
      if (currentUser) {
        localStorage.setItem(this.userKey, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(this.userKey);
      }
    });
  }
  private readInitialUser(): User | null {
    if (!this.isBrowser) {
      return null;
    }
    try {
      const raw = localStorage.getItem(this.userKey);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw);
      return parsed;
    } catch {
      return null;
    }
  }

  hasToken(): boolean {
    if (!isPlatformBrowser(this.pLATFORM_ID)) {
      return false;
    }
    return Boolean(localStorage.getItem(this.tokenKey));
  }
  logout() {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.userKey);
      this.user.set(null);
    }
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']);
  }
  setToken(token: string): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      localStorage.setItem(this.tokenKey, token);
    }
    this.isLoggedIn.set(true);
  }

  setUser(user: string | User | null): void {
    if (user === null) {
      return;
    }
    if (typeof user === 'string') {
      if (!user.trim()) {
        this.user.set(null);
        return;
      }

      try {
        this.user.set(JSON.parse(user));
      } catch (err) {
        console.log('Invalid user JSON string:', err);
      }
      return;
    }
    this.user.set(user);
  }
  getToken(): string | null {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }
  getUser(): string | null {
    if (this.isBrowser) {
      return localStorage.getItem(this.userKey);
    }
    return null;
  }

  updateUserData(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `users/updateMe/`, data);
  }

  signUp(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/signup`, data);
  }
  signIn(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/signin`, data);
  }
  forgetPassword(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/forgotPasswords`, data);
  }
  updateLoggedUserPassword(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `users/changeMyPassword`, data);
  }
  verifyResetCode(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/verifyResetCode`, data);
  }
  resetPassword(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `auth/resetPassword`, data);
  }
}
