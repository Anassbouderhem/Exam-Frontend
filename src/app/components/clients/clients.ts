import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Client } from '../../models/assurance.model';
import { Router } from '@angular/router';
import { AssuranceService } from '../../services/assurance';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clients.html',
  styleUrls: ['./clients.scss'],
})
export class ClientsComponent implements OnInit {
  clients: Client[] = [];
  errorMessage: string = '';

  constructor(
    private service: AssuranceService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.handleGetClients();
  }

  handleGetClients() {
    this.service.getClients().subscribe({
      next: (data) => {
        this.clients = data;
      },
      error: (err) => {
        this.errorMessage = 'Erreur de chargement des clients';
        console.error(err);
      },
    });
  }

  handleViewContrats(client: Client) {
    this.router.navigateByUrl(`/contrats/${client.id}`);
  }
}
