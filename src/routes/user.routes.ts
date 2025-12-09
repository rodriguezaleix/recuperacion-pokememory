import { Router } from 'express';
import { UserController } from '../controllers/user.controller';

const router = Router();
const controller = new UserController();

router.post('/', controller.create); // Para crear usuario (Login)
router.get('/', controller.getAll);  // Para ver usuarios

export default router;
