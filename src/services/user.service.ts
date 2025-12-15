import { UserRepository } from '../repositories/user.repository';

export class UserService {
    private repo = new UserRepository();

    getAll() { return this.repo.getAll(); }
    create(data: any) { return this.repo.create(data); }

    // Actualizado
    updateScore(userId: number, numCards: number, attempts: number, time: number) {
        return this.repo.updateScore(userId, numCards, attempts, time);
    }
}
