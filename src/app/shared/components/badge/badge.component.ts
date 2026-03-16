import { Component, Input } from '@angular/core';
import { StatutDemandeModel } from '../../../features/private/models/demande.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  imports: [CommonModule],
  template: `
    <ng-container [ngSwitch]="statut">
      <span *ngSwitchCase="'EN_ATTENTE'" class="badge bg-warning text-dark">
        <i class="bi bi-hourglass-split me-1"></i>En attente
      </span> 
      <span *ngSwitchCase="'ACCEPTER'" class="badge bg-success">
        <i class="bi bi-check-circle-fill me-1"></i>Acceptée
      </span>              
      <span *ngSwitchCase="'REFUSER'" class="badge bg-danger">
        <i class="bi bi-x-circle-fill me-1"></i>Refusée
      </span>                 
      <span *ngSwitchDefault class="badge bg-secondary">
        <i class="bi bi-question-circle-fill me-1"></i>Inconnu
      </span>
    </ng-container>`
})
export class BadgeComponent {
  @Input() statut:StatutDemandeModel= 'EN_ATTENTE';

}
