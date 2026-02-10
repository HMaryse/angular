//Model
    //classe Model attribut toujours public (DTO ou vue model)
//Syntaxe TypeScript pour definir une classe avec un constructeur qui initialise les propriétés de la classe.
    /*class DemandeRV {
        constructor(
            public id: number,
            public dateDemande: Date,
            public status: string,
            public heure: string
        ) {}
    }
    //ou
    class DemandeRV2 {
        //on peut ou ne pas mettre pulic ici parce qu'on consiere que c'est public si on ne met rien,juste avec cette syntaxe !
            public id: number;
            public dateDemande: Date;
            public status: string;
            public heure: string

        constructor(
            id: number,
            dateDemande: Date,
            status: string,
            heure: string
        ) {
            this.id = id;
            this.dateDemande = dateDemande;
            this.status = status;
            this.heure = heure;
        }
    }
*/
    //Enum specialite
    
    //Ennumeration
    /*export enum StatutDemandeModel {
        EN_ATTENTE = "En attente",
        ACCEPTER = "Acceptée",
        REFUSER = "Refusée"

        export enum SpecialiteModel {
        CARDIOLOGIE = "Cardiologie",
        GENERALISTE = "Médecin Généraliste",
        OCULISTE = "Oculiste"
    }
    }
    //EXPLICATION
    class PatietModelV2{
        private id: number;
        private nom: string;
        private prenom: string;
        private dateNaissance: Date;
        private email: string;
        private telephone: string;

        constructor(
            id: number,
            nom: string,
            prenom: string,
            dateNaissance: Date,
            email: string,
            telephone: string
        ) {
            this.id = id;
            this.nom = nom;
            this.prenom = prenom;
            this.dateNaissance = dateNaissance;
            this.email = email;
            this.telephone = telephone;
        }
    }
        */
       //Eviter d'utiliser des enumerations mais priviligier les types
    export type StatutDemandeModel = 
        'EN_ATTENTE' 
        | 'ACCEPTER' 
        | 'REFUSER';

    export type SpecialiteModel = 
        'CARDIOLOGIE' 
        | 'GENERALISTE' 
        | 'OCULISTE' 
        | 'NEUROLOGIE' 
        | 'DERMATOLOGIE';

    //Interface
    export interface DemandeListeRvModel {
        id: number;
        dateDemande: string;
        statut: StatutDemandeModel;
        heure: string;
        specialite: SpecialiteModel;
    }
    
    export interface DemandeRVFilterModel{
        specialite?: SpecialiteModel|'';
        statut?: StatutDemandeModel |'';
        page?: number;
        size?: number;
    }

    export interface DemandeListeReponse{
        data: DemandeListeRvModel[];
        totalPages: number;
        currentPage: number;
        totalItems: number;
        pages: number[];
        size: number;
    }

    





    class PatientModel{
        constructor(
            private id: number,
            private nom: string,
            private prenom: string,
            private dateNaissance: Date,
            private email: string,
            private telephone: string,
        ){}

    }

    