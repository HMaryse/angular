import { User } from "../core/models/user.model";

export const MOCK_USERS : User[] = [
    {
        id: 1,
        email: 'admin@hospital.com',
        password: 'admin123',
        role: 'ADMIN',
        fullname: 'Administrateur'
    },
    {
        id: 2,
        email: 'medecin@hospital.com',
        password: 'medecin123',
        role: 'MEDECIN',
        fullname: 'Dr. Dupont'
    },
    {
        id: 3,
        email: 'patient@hospital.com',
        password: 'patient123',
        role: 'PATIENT',
        fullname: 'Jean Martin'
    },
    {
        id: 4,
        email: 'secretaire@hospital.com',
        password: 'secretaire123',
        role: 'SECRETAIRE',
        fullname: 'Sophie Durand'
    }
];