import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service.js';
import { isPlatformBrowser } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  imports: [RouterLink, ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly toaster = inject(ToastrService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);

  loginForm = this.fb.group({
    email: [
      '',
      [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)],
    ],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  showPassword = signal(false);
  togglePassword(): void {
    this.showPassword.update((prev) => !prev);
  }
  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          if (res.message === 'success') {
            this.toaster.success('Login successfully');
            this.authService.setToken(res.token);
            localStorage.setItem('user', JSON.stringify(res.user));

            this.loginForm.reset();
            this.router.navigate(['/']);
          }
        },
        error: () => {
          this.loginForm.markAllAsTouched();
        },
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
