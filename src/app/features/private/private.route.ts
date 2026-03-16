import { Routes } from "@angular/router";
import { PrivateComponent } from "./private.component";
import { isConnectGuard } from "../../core/guards/is-connect.guard";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { FormDemandeComponent } from "./demande-rv/form-demande/form-demande.component";
import { ListDemandeComponent } from "./demande-rv/list-demande/list-demande.component";
import { demandeResolver } from "./demande-rv/resolver/demande.resolver";

export const PRIVATE_ROUTES: Routes = [
  //private routes
  {
    path: '',
    canActivateChild: [isConnectGuard],
    component: PrivateComponent,
    children: [
      {
        path: '',
        redirectTo: 'dash',
        pathMatch: 'full',
      },
      { 
          path: 'dash',
          component: DashboardComponent 
      },
        { 
          path: 'create-demande',
          component: FormDemandeComponent 
      },
      { 
          path: 'list-demande',
          component: ListDemandeComponent,
          resolve: {
            demandes: demandeResolver
          }
      },
    ]
  },
]
  