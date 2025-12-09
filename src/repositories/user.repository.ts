import { IUser } from '../interfaces/user.interface';

// Base de datos de usuarios
const usersDB: IUser[] = [];

export class UserRepository {
    getAll(): IUser[] {
        return usersDB;
    }

    create(data: { name: string; email: string }): IUser {
        const newUser: IUser = {
            id: usersDB.length + 1,
            name: data.name,
            email: data.email
        };
        usersDB.push(newUser);
        return newUser;
    }


}
