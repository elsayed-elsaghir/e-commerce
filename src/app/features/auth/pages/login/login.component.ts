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

@Component({
  imports: [RouterLink, ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);

  loginForm = this.fb.group(
    {
      email: ['', Validators.required],
      password: ['', Validators.required],
    },
    { updateOn: 'submit' },
  );

  isCorrect = signal<boolean>(true);
  onSubmit() {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          if (typeof localStorage !== 'undefined') {
          }
          this.authService.setToken(res.token);
          localStorage.setItem('user', JSON.stringify(res.user));
          this.isCorrect.set(true);
          this.loginForm.reset();
          this.router.navigate(['/']);
        },
        error: () => {
          this.isCorrect.set(false);
        },
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
