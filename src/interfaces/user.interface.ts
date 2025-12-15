export interface IUser {
    id: number;
    name: string;
    email: string;
    // Ahora guardamos intentos Y tiempo
    records: { [key: number]: { attempts: number, time: number } };
}
