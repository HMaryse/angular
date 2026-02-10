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
    export enum SpecialiteModel {
        CARDIOLOGIE = "Cardiologie",
        GENERALISTE = "Médecin Généraliste",
        OCULISTE = "Oculiste"
    }
    //Ennumeration
    export enum StatutDemandeModel {
        EN_ATTENTE = "En attente",
        ACCEPTER = "Acceptée",
        REFUSER = "Refusée"
    }

    //Interface
    export interface DemandeListeRvModel {
        id: number;
        dateDemande: string;
        status: StatutDemandeModel;
        heure: string;
        specialite: SpecialiteModel;
    }
    