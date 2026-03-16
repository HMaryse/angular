import { ResolveFn } from '@angular/router';
import { DemandeListeReponse, DemandeRVFilterModel } from '../../models/demande.model';
import { DEMANDE_SERVICE_TOKEN, DemandeServiceInterface } from '../services/interfaces/demande.interface.service';
import { inject } from '@angular/core';

export const demandeResolver: ResolveFn<DemandeListeReponse> = () => {

  const demandeService = inject(DEMANDE_SERVICE_TOKEN) as DemandeServiceInterface;

  const filter: DemandeRVFilterModel = {
    specialite: '',
    statut: ''
  };

  return demandeService.getDemandesRV(filter);

};