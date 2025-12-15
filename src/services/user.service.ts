import { UserRepository } from '../repositories/user.repository';

export class UserService {
    private repo = new UserRepository();

    getAll() { return this.repo.getAll(); }

    create(data: any) { return this.repo.create(data); }

    // Nuevo
    updateScore(userId: number, numCards: number, attempts: number) {
        return this.repo.updateScore(userId, numCards, attempts);
    }
}
