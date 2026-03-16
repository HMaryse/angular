import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DemandeListeRvModel,StatutDemandeModel,SpecialiteModel, DemandeRVFilterModel, DemandeListeReponse } from '../../models/demande.model';

import { FormsModule } from '@angular/forms';
import { CommonModule, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { DemandeMockService } from '../services/demande.mock.service';
import { DEMANDE_SERVICE_TOKEN, DemandeServiceInterface } from '../services/interfaces/demande.interface.service';
import { AlertComponent } from "../../../../shared/components/alert/alert.component";
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';



@Component({
  imports: [CommonModule,RouterLink, FormsModule, AlertComponent,BadgeComponent,PaginationComponent],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent implements OnInit {
  title: string = "Mes demandes de RV";

  demandeResponse?:DemandeListeReponse;
  filter:DemandeRVFilterModel = {
    specialite: '',
    statut: ''

  }
  subscription: any;
  constructor(
    private cdr:ChangeDetectorRef,
    private route:ActivatedRoute,
    @Inject(DEMANDE_SERVICE_TOKEN) private demandeService: DemandeServiceInterface
  ) {
  }
  ngOnDestroy():void{
    this.subscription?.unsubscribe();
  }
  ngOnInit(): void {
    //recuperer les demandes de RV depuis le service
    console.log("DATA RESOLVER :", this.route.snapshot.data);
    this.demandeResponse = this.route.snapshot.data['demandes'] as DemandeListeReponse;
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