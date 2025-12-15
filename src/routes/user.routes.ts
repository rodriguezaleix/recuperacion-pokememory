import { Router } from 'express';
import { UserController } from '../controllers/user.controller';

const router = Router();
const controller = new UserController();

router.post('/', controller.create);      // Login / Registro
router.get('/', controller.getAll);       // Ver todos
router.put('/:id/score', controller.updateScore); // Guardar puntuación

export default router;
