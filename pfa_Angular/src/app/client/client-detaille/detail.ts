import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-client-detail',
  standalone: true,               
  imports: [CommonModule, RouterModule], 
  templateUrl: './detail.html',
   styleUrls: ['./detail.scss'],
})
export class ClientDetail implements OnInit {

  client: any = null;

  constructor(
    private route: ActivatedRoute,
    private clientService: ClientService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const clientId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadClient(clientId);
  }

  loadClient(id: number) {
    this.clientService.getClientById(id).subscribe({
      next: (res) => this.client = res,
    });
  }
}
