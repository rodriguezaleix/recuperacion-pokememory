import { FilmRepository } from '../repositories/film.repository';

export class FilmService {
    private repo = new FilmRepository();

    getAll() {
        return this.repo.getAll();
    }

    create(data: any) {
        return this.repo.create(data);
    }

    update(id: number, data: any) {
        return this.repo.update(id, data);
    }

    delete(id: number) {
        return this.repo.delete(id);
    }
}
