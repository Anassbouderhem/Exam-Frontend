import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Client, Contrat } from '../models/assurance.model';

@Injectable({ providedIn: 'root' })
export class AssuranceService {
  private host = 'http://localhost:8085/api';

  constructor(private http: HttpClient) {}

  public getClients(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.host}/clients`);
  }

  public getContratsByClient(clientId: number): Observable<Contrat[]> {
    return this.http.get<Contrat[]>(`${this.host}/clients/${clientId}/contrats`);
  }

  public saveContratAuto(contrat: any): Observable<any> {
    return this.http.post(`${this.host}/contrats/auto`, contrat);
  }
}
