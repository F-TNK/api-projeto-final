import { Router } from 'express';
import { getUsuarios, getUsuariosById, createUsuarios, updateUsuarios, deleteUsuarios } from "../controllers/usuariosController.js";

const router = Router();

router.get("/", getUsuarios);
router.get("/:id", getUsuariosById);
router.post("/", createUsuarios);
router.put('/:id', updateUsuarios);
router.delete('/:id', deleteUsuarios);

export default router;
