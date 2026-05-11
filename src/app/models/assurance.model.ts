export interface Client {
  id: number;
  nom: string;
  email: string;
}
export interface Contrat {
  id?: number;
  dateSouscription: string;
  statut: string;
  montantCotisation: number;
  type?: string;
  clientId: number;
}
