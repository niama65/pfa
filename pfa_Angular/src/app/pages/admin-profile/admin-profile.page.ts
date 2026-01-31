import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AdminProfileFacade } from '../../facades/admin-profile.facade';

@Component({
  standalone: true,
  selector: 'app-admin-profile-page',
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-profile.page.html',
  styleUrls: ['./admin-profile.page.scss']
})
export class AdminProfilePage implements OnInit {
  loading$ = this.facade.loading$;
  profile$ = this.facade.profile$;
  error$ = this.facade.error$;

  // 🔥 pour tester : admin id = 1
  private readonly adminId = 1;

  constructor(private facade: AdminProfileFacade, private router: Router) {}

  ngOnInit(): void {
    this.facade.loadProfile(this.adminId);
  }

  goEdit(): void {
    this.router.navigate(['/admin-profile-edit']);
  }
}
