import { HttpClient } from '@angular/common/http';
import { inject, PLATFORM_ID, Service, signal } from '@angular/core';
import { environment } from '../../../../environments/environment.development.js';
import type { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Service()
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  tokenKey = 'token';

  isLoggedIn = signal<boolean>(this.hasToken());

  hasToken(): boolean {
    if (!isPlatformBrowser(this.pLATFORM_ID)) {
      return false;
    }
    return Boolean(localStorage.getItem(this.tokenKey));
  }
  logout() {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      localStorage.removeItem(this.tokenKey);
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
  getToken(): string | null {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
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
  verifyResetCode(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/verifyResetCode`, data);
  }
  resetPassword(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `auth/resetPassword`, data);
  }
}
