import { Component, computed, inject, signal, type OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, type AbstractControl } from '@angular/forms';
import { BannerComponent } from '../../../shared/ui/components/banner/banner.component';
import { AddressService } from '../services/address.service.js';
import type { Address } from '../models/address.interface.js';
import { AuthService } from '../../auth/services/auth.service.js';
import type { User } from '../models/user.interface.js';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, BannerComponent],
  selector: 'app-account',
  styleUrl: './account.component.css',
  templateUrl: './account.component.html',
})
export class AccountComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly addressService = inject(AddressService);
  private readonly authService = inject(AuthService);
  private readonly toaster = inject(ToastrService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly activeTab = signal<'addresses' | 'settings'>('addresses');
  readonly isAddModalOpen = signal<boolean>(false);
  readonly showCurrentPassword = signal(false);
  readonly showNewPassword = signal(false);
  readonly showConfirmPassword = signal(false);

  user = computed(() => this.authService.user());

  addresses = signal<Address[]>([]);
  ngOnInit(): void {
    this.getUserAddresses();
    this.syncProfileForm();
    this.listenToTabQueryParam();
  }
  listenToTabQueryParam(): void {
    this.route.queryParamMap.subscribe((params) => {
      const tab = params.get('tab');
      if (tab === 'settings' || tab === 'addresses') {
        this.selectTab(tab);
      }
    });
  }

  onUpdateUserPassword() {
    if (this.passwordForm.valid) {
      this.authService.updateLoggedUserPassword(this.passwordForm.value).subscribe({
        next: (res) => {
          console.log(res);
          this.authService.setToken(res.token);
          this.toaster.success('Password updated successfully');
          this.passwordForm.reset();
        },
      });
    } else {
      this.passwordForm.markAllAsTouched();
    }
  }
  getUserAddresses() {
    this.addressService.getUserAddresses().subscribe({
      next: (res) => {
        this.addresses.set(res.data);
      },
    });
  }
  readonly addAddressForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    details: ['', [Validators.required, Validators.minLength(10)]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    city: ['', [Validators.required, Validators.minLength(2)]],
  });
  readonly profileForm = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    },
    { updateOn: 'submit' },
  );
  readonly passwordForm = this.fb.group(
    {
      currentPassword: ['', [Validators.required]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          ),
        ],
      ],
      rePassword: ['', [Validators.required]],
    },
    { updateOn: 'submit', validators: this.confirmPassword },
  );

  confirmPassword(group: AbstractControl) {
    const password = group.get('password')?.value;
    const rePassword = group.get('rePassword')?.value;

    if (password !== rePassword) {
      return { mismatch: true };
    } else return null;
  }

  private syncProfileForm(): void {
    const currentUser = this.user();
    this.profileForm.patchValue({
      name: currentUser?.name ?? '',
      email: currentUser?.email ?? '',
      phone: currentUser?.phone ?? '',
    });
  }
  saveProfileChanges() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const payload = this.profileForm.getRawValue();
    console.log(payload);
    this.authService.updateUserData(payload).subscribe({
      next: (res) => {
        console.log(res);
        if (res.message === 'success') {
          this.authService.setUser(JSON.stringify(res.user));
          this.toaster.success('updated successfully');
        }
      },
    });
  }

  selectTab(tab: 'addresses' | 'settings'): void {
    this.activeTab.set(tab);
    if (tab === 'settings') {
      this.syncProfileForm();
    }
  }

  onAddAddress(): void {
    this.addAddressForm.reset();
    this.isAddModalOpen.set(true);
  }

  closeAddModal(): void {
    this.isAddModalOpen.set(false);
  }

  submitAddAddress(): void {
    if (this.addAddressForm.invalid) {
      this.addAddressForm.markAllAsTouched();
      return;
    }

    const payload = this.addAddressForm.getRawValue();

    this.addressService.addAddress(payload).subscribe({
      next: (res) => {
        if (Array.isArray(res?.data)) {
          this.addresses.set(res.data);
        } else {
          this.getUserAddresses();
        }

        this.addAddressForm.reset();
        this.isAddModalOpen.set(false);
      },
    });
  }

  onEditAddress(): void {}

  onDeleteAddress(addressId: string): void {
    this.addressService.removeAddress(addressId).subscribe({
      next: (res) => {
        console.log(res);
        this.getUserAddresses();
      },
    });
  }
}
