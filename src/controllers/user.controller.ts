import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

export class UserController {
    private service = new UserService();

    getAll = (req: Request, res: Response) => {
        res.json(this.service.getAll());
    }

    create = (req: Request, res: Response) => {
        const user = this.service.create(req.body);
        res.status(201).json(user);
    }
}
