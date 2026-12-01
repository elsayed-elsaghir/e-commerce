import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, type AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service.js';
import { ToastrService } from 'ngx-toastr';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.component.css',
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  registerForm = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          ),
        ],
      ],
      rePassword: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    },
    { validators: this.confirmPassword },
  );

  confirmPassword(group: AbstractControl) {
    const password = group.get('password')?.value;
    const rePassword = group.get('rePassword')?.value;

    if (password !== rePassword) {
      return { mismatch: true };
    } else return null;
  }

  private readonly toastr = inject(ToastrService);

  submitForm() {
    if (this.registerForm.valid) {
      // console.log(this.registerForm.value);
      this.authService.signUp(this.registerForm.value).subscribe({
        next: (res) => {
          // clean from
          this.toastr.success('Account created', 'Success', {
            positionClass: 'toast-top-center',
          });
          this.registerForm.reset();
          // navigate to login
          this.router.navigate(['/login']);
        },
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
  removeFormData() {}
}
