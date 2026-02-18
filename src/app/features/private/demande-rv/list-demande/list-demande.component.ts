import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemandeListeRvModel,StatutDemandeModel,SpecialiteModel, DemandeRVFilterModel, DemandeListeReponse } from '../../models/demande.model';

import { DemandeService } from '../services/demande.service';
import { FormsModule } from '@angular/forms';
import { NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { DemandeMockService } from '../services/demande.mock.service';


@Component({
  selector: 'app-list-demande',
  imports: [RouterLink,FormsModule,NgSwitchCase,NgSwitch,NgSwitchDefault],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent implements OnInit {
  title: string = "Mes demandes de RV";

  demandeResponse?:DemandeListeReponse;
  filter:DemandeRVFilterModel = {
    specialite: '',
    statut: 'EN_ATTENTE'

  }
  subscription: any;
  constructor(private demandeService: DemandeMockService) {
  }
  ngOnDestroy():void{
    alert("ListDemandeCompnent detruit");
  }
  ngOnInit(): void {
    //recuperer les demandes de RV depuis le service
    this.loadDemandes();
  }
  /*onTape($event: any) {
    this.title = $event.target.value;
  }*/
  onFilterStatusAndSpecialiteChange(): void{
    //console.log("Statut selectionnee :", this.filter.statut);
    this.loadDemandes();
  }
  //onFilterSpecialiteChange(): void{
    //console.log("Specialite selectionnee :", this.filter.specialite);
    //this.loadDemandes();
  //}
  private loadDemandes(): void {
    this.subscription = this.demandeService.getDemandesRV(this.filter).subscribe({
      next: (response:DemandeListeReponse) => {
        this.demandeResponse = response;
      },
      error: (error) => {
        console.error("Erreur lors du chargement des demandes de RV:", error);
      },
      complete: () => {console.log("Chargement des demandes de RV terminé.");
      }
    });
  }
  onPageChange(indexPage: number): void{
      this.filter.page = indexPage;
      this.loadDemandes();
  }
  get desactivePrecedent(): boolean{
    return !(this.demandeResponse!=undefined && this.demandeResponse.currentPage > 1) ;
  }
  get desactiveSuivant(): boolean{
    return !(this.demandeResponse!=undefined && this.demandeResponse.currentPage < this.demandeResponse.totalPages) ;
  }
}
