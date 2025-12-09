import { Router } from 'express';
import { FilmController } from '../controllers/film.controller';

const router = Router();
const controller = new FilmController();

router.get('/', controller.getAll);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
