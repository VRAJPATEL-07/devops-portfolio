import { Router } from 'express';
import { login } from '../controllers/authController.js';
import { validateBody } from '../middleware/validate.js';
import { loginSchema } from '../validators/auth.js';

const router = Router();

router.post('/login', validateBody(loginSchema), login);

export default router;