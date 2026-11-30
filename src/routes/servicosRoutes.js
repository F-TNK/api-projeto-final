servicosRoutes
import { Router } from 'express';
import { getServicos, getServicosById, createServicos, updateServicos, deleteServicos } from '../controllers/servicosController.js';

const router = Router();

router.get('/', getServicos);
router.get('/:id', getServicosById);
router.post('/', createServicos);
router.put('/:id', updateServicos);
router.delete('/:id', deleteServicos);

export default router;