import { IUser } from '../interfaces/user.interface';

const usersDB: IUser[] = [];

export class UserRepository {
    getAll(): IUser[] { return usersDB; }

    create(data: { name: string; email: string }): IUser {
        const existingUser = usersDB.find(u => u.email === data.email);
        if (existingUser) {
            existingUser.name = data.name;
            return existingUser;
        }

        const newUser: IUser = {
            id: usersDB.length + 1,
            name: data.name,
            email: data.email,
            records: {}
        };
        usersDB.push(newUser);
        return newUser;
    }

    // ACTUALIZADO: Recibe también el tiempo
    updateScore(userId: number, numCards: number, attempts: number, time: number): IUser | null {
        const user = usersDB.find(u => u.id === userId);
        if (!user) return null;

        const currentRecord = user.records[numCards];
        let isBest = false;

        // Lógica de Récord:
        if (!currentRecord) {
            // Si no existía récord, este es el mejor
            isBest = true;
        } else {
            // Si tiene MENOS intentos, es mejor
            if (attempts < currentRecord.attempts) {
                isBest = true;
            }
            // Si tiene MISMOS intentos pero MENOS tiempo, también es mejor
            else if (attempts === currentRecord.attempts && time < currentRecord.time) {
                isBest = true;
            }
        }

        if (isBest) {
            user.records[numCards] = { attempts, time };
        }

        return user;
    }
}
