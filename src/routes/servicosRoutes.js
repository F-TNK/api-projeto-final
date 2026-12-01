import { Router } from 'express';
import { getServicos, getServicosById, createServicos, updateServicos, deleteServicos, alterarStatus } from '../controllers/servicosController.js';
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get('/', getServicos);
router.get('/:id', getServicosById);
router.post('/', autenticar, createServicos);
router.put('/:id', autenticar, updateServicos);
router.delete('/:id', autenticar, deleteServicos);
router.patch('/:id/status', autenticar, alterarStatus); // extensão opcional

export default router;