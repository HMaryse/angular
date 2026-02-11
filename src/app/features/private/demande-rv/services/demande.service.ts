import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mocks';
import { DemandeListeReponse, DemandeListeRvModel, DemandeRVFilterModel } from '../../models/demande.model';
import { environment } from '../../../../../environments/environment.development';



@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  constructor() { }

  public getDemandesRV(filtreDemande: DemandeRVFilterModel): DemandeListeReponse {
    //simuler un appel asynchrone vers un backend pour recuperer les demandes de RV en fonction des filtres
    setTimeout(() => {
      console.log("appel backend :");
    }, 1000);
    let demandes = [...MOCK_DEMANDES];
    if(filtreDemande.statut){
      demandes = demandes.filter(d => d.statut === filtreDemande.statut);
    }
    if(filtreDemande.specialite){
      demandes = demandes.filter(d => d.specialite === filtreDemande.specialite);
    }
    const page = filtreDemande.page || 1;
    const size = filtreDemande.size || environment.limit || 5;
    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const totalPages = Math.ceil(demandes.length / size);
    /*
    const pages: number[] = [];
    for(let i=1; i<=totalPages; i++){
      pages.push(i);
    }*/
    

    const pages: number[] = Array.from({ length: totalPages }, (_, i) => i + 1);
    const demandesByPage = demandes.slice(startIndex, endIndex);
    return {
        data: demandesByPage,
        totalPages: totalPages,
        currentPage: page,
        totalItems: demandes.length,
        pages: pages,
        size: size
      };
      
    
  }
}
