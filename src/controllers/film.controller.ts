import { Request, Response } from 'express';
import { FilmService } from '../services/film.service';

export class FilmController {
    private service = new FilmService();

    getAll = (req: Request, res: Response) => {
        res.json(this.service.getAll());
    }

    create = (req: Request, res: Response) => {
        const newFilm = this.service.create(req.body);
        res.json(newFilm);
    }

    update = (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        const updated = this.service.update(id, req.body);
        if (updated) {
            res.json(updated);
        } else {
            res.status(404).json({ message: 'Not found' });
        }
    }

    delete = (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        const success = this.service.delete(id);
        if (success) {
            res.json({ message: 'Deleted' });
        } else {
            res.status(404).json({ message: 'Not found' });
        }
    }
}
