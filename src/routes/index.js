import { Router } from 'express';
import apiRouter from './api/index.js';

const router = Router();

router.get('/', (req, res) => {
	res.json({ message: 'Welcome to the API' });
});

router.use('/api', apiRouter);

export default router;
