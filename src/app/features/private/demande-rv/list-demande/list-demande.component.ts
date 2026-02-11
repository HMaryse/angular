import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemandeListeRvModel,StatutDemandeModel,SpecialiteModel, DemandeRVFilterModel, DemandeListeReponse } from '../../models/demande.model';

import { DemandeService } from '../services/demande.service';
import { FormsModule } from '@angular/forms';
import { NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';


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
  constructor(private demandeService: DemandeService) {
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
    this.demandeResponse = this.demandeService.getDemandesRV(this.filter);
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
