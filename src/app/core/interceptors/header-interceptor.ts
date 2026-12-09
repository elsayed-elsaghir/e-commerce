import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../features/auth/services/auth.service.js';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  if (authService.getToken()) {
    req = req.clone({
      setHeaders: {
        token: `${authService.getToken()}`,
      },
    });
  }
  return next(req);
};
