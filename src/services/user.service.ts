import { UserRepository } from '../repositories/user.repository';

export class UserService {
    private repo = new UserRepository();

    getAll() {
        return this.repo.getAll();
    }

    create(data: any) {
        // Aquí podrías validar que el email tenga @, etc.
        return this.repo.create(data);
    }
}
