import { Router } from 'express';
import { getCategorias, getCategoriasById, createCategorias, updateCategorias, deleteCategorias } from "../controllers/categoriasController.js";
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get("/", getCategorias);
router.get("/:id", getCategoriasById);
router.post("/", autenticar, createCategorias);
router.put('/:id', autenticar, updateCategorias);
router.delete('/:id', autenticar, deleteCategorias);

export default router;
