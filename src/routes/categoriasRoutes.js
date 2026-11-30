import { Router } from 'express';
import { getCategorias, getCategoriasById, createCategorias, updateCategorias, deleteCategorias } from "../controllers/categoriasController.js";

const router = Router();

router.get("/", getCategorias);
router.get("/:id", getCategoriasById);
router.post("/", createCategorias);
router.put('/:id', updateCategorias);
router.delete('/:id', deleteCategorias);

export default router;
