import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

export class UserController {
    private service = new UserService();

    getAll = (req: Request, res: Response) => {
        res.json(this.service.getAll());
    }

    create = (req: Request, res: Response) => {
        const user = this.service.create(req.body);
        res.status(200).json(user);
    }

    // Nuevo: PUT /users/:id/score
    updateScore = (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const { numCards, attempts } = req.body;

        const updatedUser = this.service.updateScore(id, numCards, attempts);

        if (updatedUser) {
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: "Usuario no encontrado" });
        }
    }
}
