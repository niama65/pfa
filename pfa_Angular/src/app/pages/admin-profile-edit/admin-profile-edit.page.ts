import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AdminProfileFacade } from '../../facades/admin-profile.facade';
import { take } from 'rxjs/operators';

@Component({
  standalone: true,
  selector: 'app-admin-profile-edit-page',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './admin-profile-edit.page.html'
})
export class AdminProfileEditPage implements OnInit {
  loading$ = this.facade.loading$;
  error$ = this.facade.error$;
  profile$ = this.facade.profile$;

  private readonly adminId = 1;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    nom: ['', [Validators.required, Validators.minLength(2)]],
    prenom: ['', [Validators.required, Validators.minLength(2)]]
  });

  constructor(private fb: FormBuilder, private facade: AdminProfileFacade, private router: Router) {}

  ngOnInit(): void {
    // charger profil si pas déjà chargé
    this.facade.loadProfile(this.adminId);

    // remplir form une seule fois dès qu'on a les données
    this.profile$.pipe(take(1)).subscribe((p) => {
      if (!p) return;
      this.form.patchValue({
        email: p.email,
        nom: p.nom,
        prenom: p.prenom
      });
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.facade.updateProfile(this.adminId, this.form.value, () => {
      this.router.navigate(['/admin-profile']);
    });
  }

  cancel(): void {
    this.router.navigate(['/admin-profile']);
  }
}
