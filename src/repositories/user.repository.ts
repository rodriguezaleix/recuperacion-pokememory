import { IUser } from '../interfaces/user.interface';

const usersDB: IUser[] = [];

export class UserRepository {
    getAll(): IUser[] {
        return usersDB;
    }

    // Login o Registro
    create(data: { name: string; email: string }): IUser {
        // 1. Buscamos si ya existe por email
        const existingUser = usersDB.find(u => u.email === data.email);

        if (existingUser) {
            // Si existe, actualizamos el nombre por si acaso y lo devolvemos
            existingUser.name = data.name;
            return existingUser;
        }

        // 2. Si no existe, creamos uno nuevo
        const newUser: IUser = {
            id: usersDB.length + 1,
            name: data.name,
            email: data.email,
            records: {} // Empieza sin récords
        };
        usersDB.push(newUser);
        return newUser;
    }

    // Nuevo: Guardar récord
    updateScore(userId: number, numCards: number, attempts: number): IUser | null {
        const user = usersDB.find(u => u.id === userId);
        if (!user) return null;

        // Si no tiene récord en este nº de cartas O el nuevo intento es mejor (menor), guardamos
        const currentRecord = user.records[numCards];

        if (!currentRecord || attempts < currentRecord) {
            user.records[numCards] = attempts;
        }

        return user;
    }
}
