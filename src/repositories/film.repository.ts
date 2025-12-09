import { IFilm } from '../interfaces/film.interface';

// Array en memoria que actúa como base de datos
const films: IFilm[] = [
    { id: 1, title: "Film Demo", director: "Demo Director", year: 2024 }
];

export class FilmRepository {
    getAll(): IFilm[] {
        return films;
    }

    create(data: any): IFilm {
        const newFilm = {
            id: films.length + 1,
            title: data.title,
            director: data.director,
            year: data.year
        };
        films.push(newFilm);
        return newFilm;
    }

    update(id: number, data: any): IFilm | undefined {
        const index = films.findIndex(f => f.id === id);
        if (index !== -1) {
            films[index] = { ...films[index], ...data };
            return films[index];
        }
        return undefined;
    }

    delete(id: number): boolean {
        const index = films.findIndex(f => f.id === id);
        if (index !== -1) {
            films.splice(index, 1);
            return true;
        }
        return false;
    }
}
