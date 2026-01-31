// angular import
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router'; // ✅ add

// bootstrap import
import { NgbDropdownConfig } from '@ng-bootstrap/ng-bootstrap';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';

@Component({
  selector: 'app-nav-right',
  standalone: true,
  imports: [SharedModule, RouterModule], // ✅ add RouterModule
  templateUrl: './nav-right.component.html',
  styleUrls: ['./nav-right.component.scss'],
  providers: [NgbDropdownConfig]
})
export class NavRightComponent {
  constructor() {
    const config = inject(NgbDropdownConfig);
    config.placement = 'bottom-right';
  }
}
