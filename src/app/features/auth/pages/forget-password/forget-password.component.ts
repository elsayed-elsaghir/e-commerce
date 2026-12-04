import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  ReactiveFormsModule,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service.js';
import { ToastrService } from 'ngx-toastr';

@Component({
  imports: [RouterLink, ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-forget-password',
  styleUrl: './forget-password.component.css',
  templateUrl: './forget-password.component.html',
})
export class ForgetPasswordComponent {
  step = signal(1);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toaster = inject(ToastrService);

  savedEmail: string | null = '';
  email = new FormControl('', [Validators.required, Validators.email]);
  verificationCode = new FormControl('', [Validators.required]);
  newPassword = new FormControl('', [
    Validators.required,
    Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
  ]);

  submitEmail(e: SubmitEvent) {
    e.preventDefault();

    if (this.email.valid) {
      const data = { email: this.email.value };
      this.authService.forgetPassword(data).subscribe({
        next: (res) => {
          // navigate to verify code
          this.savedEmail = this.email.value;
          this.email.reset();
          this.step.set(2);
        },
      });
    } else {
      this.email.markAsTouched;
    }
  }
  resendCode() {
    if (this.savedEmail) {
      const data = { email: this.savedEmail };
      this.authService.forgetPassword(data).subscribe({
        next: () => {},
      });
    }
  }
  submitCode(e: SubmitEvent) {
    e.preventDefault();

    if (this.verificationCode.valid) {
      const data = { resetCode: this.verificationCode.value };
      this.authService.verifyResetCode(data).subscribe({
        next: (res) => {
          console.log(res);
          // navigate to reset password
          this.verificationCode.reset();
          this.step.set(3);
        },
      });
    } else {
      this.verificationCode.markAsTouched;
    }
  }
  submitNewPassword(e: SubmitEvent) {
    e.preventDefault();

    if (this.newPassword.valid) {
      const data = {
        email: this.savedEmail,
        newPassword: this.newPassword.value,
      };
      this.authService.resetPassword(data).subscribe({
        next: (res) => {
          this.toaster.success('Your password has been reset successfully.');
          this.router.navigate(['/login']);
        },
      });
    } else {
      this.newPassword.markAsTouched;
    }
  }
  changeEmail() {
    this.step.set(1);
  }
}
