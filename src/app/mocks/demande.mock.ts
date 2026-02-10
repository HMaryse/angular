import { DemandeListeRvModel } from "../features/private/models/demande.model";

//base de donne mocks de demande de RV
//simulation de donnees venant d'une API ou d'une base de donnees

export const MOCK_DEMANDES:DemandeListeRvModel[] = [
    { id: 1, dateDemande: '2024-07-01', heure: '10:00', statut: 'EN_ATTENTE',specialite: 'CARDIOLOGIE' },
    { id: 2, dateDemande: '2024-07-05', heure: '14:00', statut: 'ACCEPTER',specialite: 'GENERALISTE' },
    { id: 3, dateDemande: '2024-07-10', heure: '09:00', statut: 'REFUSER',specialite: 'OCULISTE' },
    { id: 4, dateDemande: '2024-07-15', heure: '11:00', statut: 'EN_ATTENTE',specialite: 'NEUROLOGIE' },
    { id: 5, dateDemande: '2024-07-20', heure: '15:00', statut: 'EN_ATTENTE',specialite: 'DERMATOLOGIE' },
    { id: 6, dateDemande: '2024-07-25', heure: '13:00', statut: 'EN_ATTENTE',specialite: 'CARDIOLOGIE' },
  ];