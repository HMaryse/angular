import { Observable } from "rxjs";
import { DemandeListeReponse, DemandeRVFilterModel } from "../../../models/demande.model";

export interface DemandeServiceInterface {
    getDemandesRV(filtreDemande: DemandeRVFilterModel): Observable<DemandeListeReponse>;
    
}