import { Router } from 'express';
import { postLogin } from "../controllers/loginControllers";

const router = Router();

router.post('/login', postLogin);

export default router;