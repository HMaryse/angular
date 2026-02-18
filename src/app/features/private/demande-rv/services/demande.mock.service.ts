import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mocks';
import { DemandeListeReponse, DemandeListeRvModel, DemandeRVFilterModel } from '../../models/demande.model';
import { environment } from '../../../../../environments/environment.development';
import { delay, Observable, of } from 'rxjs';
import { DemandeServiceInterface } from './interfaces/demande.interface.service';



@Injectable({
  providedIn: 'root'
})
export class DemandeMockService implements DemandeServiceInterface {

  constructor() { }
    

  public getDemandesRV(filtreDemande: DemandeRVFilterModel):Observable<DemandeListeReponse> {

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
    
    

    const pages: number[] = Array.from({ length: totalPages }, (_, i) => i + 1);
    const demandesByPage = demandes.slice(startIndex, endIndex);
    return of({
        data: demandesByPage,
        totalPages: totalPages,
        currentPage: page,
        totalItems: demandes.length,
        pages: pages,
        size: size
      });
      
    
  }
}
