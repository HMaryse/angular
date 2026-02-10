import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemandeListeRvModel,StatutDemandeModel,SpecialiteModel } from '../../models/demande.model';


@Component({
  selector: 'app-list-demande',
  imports: [RouterLink],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent {
   title: string = "Mes demandes de RV";

   demandes:DemandeListeRvModel[] = [
    { id: 1, dateDemande: '2024-07-01', heure: '10:00', status: StatutDemandeModel.EN_ATTENTE,specialite: SpecialiteModel.CARDIOLOGIE },
    { id: 2, dateDemande: '2024-07-05', heure: '14:00', status: StatutDemandeModel.ACCEPTER,specialite: SpecialiteModel.GENERALISTE },
    { id: 3, dateDemande: '2024-07-10', heure: '09:00', status: StatutDemandeModel.REFUSER,specialite: SpecialiteModel.OCULISTE }
  ];

  
}
