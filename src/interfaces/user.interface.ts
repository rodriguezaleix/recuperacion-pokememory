export interface IUser {
    id: number;
    name: string;
    email: string;
    // Ejemplo: { 4: 10, 8: 15 } -> En 4 cartas hizo 10 intentos...
    records: { [key: number]: number };
}
