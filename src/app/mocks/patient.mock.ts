import { PatientModel} from "../core/models/patient.model";

export const MOCK_PATIENTS : PatientModel[] = [
    {
        id: 1,
        nom: 'Dupont',
        prenom: 'Jean',
        telephone: '0123456789',
        adresse: '123 Rue de la Paix, 75001 Paris',
        antecedents: 'Hypertension, Diabète de type 2'
    },
    {
        id: 2,
        nom: 'Martin',
        prenom: 'Sophie',
        telephone: '0987654321',
        adresse: '456 Avenue des Champs-Élysées, 75008 Paris',
        antecedents: 'Asthme, Allergie aux pollens'
    },
    {
        id: 3,
        nom: 'Durand',
        prenom: 'Pierre',
        telephone: '0112233445',
        adresse: '789 Boulevard Saint-Germain, 75005 Paris',
        antecedents: 'Asthme, Allergie aux pollens'
    },
    {
        id: 4,
        nom: 'Lefebvre',
        prenom: 'Marie',
        telephone: '0155667788',
        adresse: '321 Rue de Rivoli, 75004 Paris',
        antecedents: 'Rhinite allergique'
    }
        
    
];