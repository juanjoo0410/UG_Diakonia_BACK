import { Router } from "express";
import {
    create, getAllByDate, getAll, getById, update, deleteById,
    getAllSemanalesByPeriodo,
    getAllResumen,
    importJson
} from "../controllers/beneficiario-proyecto-asistencia.controller";
import { checkJwt } from "../middlewares/session";

const router = Router();

router.post('/', checkJwt, create);
router.post('/getAllByDate', checkJwt, getAllByDate);
router.post('/getAllSemanalesByPeriodo', checkJwt, getAllSemanalesByPeriodo);
router.post('/getAllResumen', checkJwt, getAllResumen);
router.post('/importJson', checkJwt, importJson);
router.put('/', checkJwt, update);
router.get('/', checkJwt, getAll);
router.get('/:id', checkJwt, getById);
router.delete('/:id', checkJwt, deleteById);

export default router;