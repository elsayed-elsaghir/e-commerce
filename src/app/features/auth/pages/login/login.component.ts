import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service.js';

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

  loginForm = this.fb.group(
    {
      email: ['', Validators.required],
      password: ['', Validators.required],
    },
    { updateOn: 'submit' },
  );

  isCorrect = signal<boolean>(true);
  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          localStorage.setItem('token', JSON.stringify(res.token));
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
