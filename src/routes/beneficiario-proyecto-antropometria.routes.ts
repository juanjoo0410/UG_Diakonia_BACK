import { Router } from "express";
import {
    create, getAllByDate, getAll, getById, update, deleteById,
    calculateZScores,
    getDataForGraphic,
    getAllResumen
} from "../controllers/beneficiario-proyecto-antropometria.controller";
import { checkJwt } from "../middlewares/session";

const router = Router();

router.post('/', checkJwt, create);
router.post('/getAllByDate', checkJwt, getAllByDate);
router.post('/calculateZScores', checkJwt, calculateZScores);
router.post('/getDataForGraphic', checkJwt, getDataForGraphic);
router.post('/getAllResumen', checkJwt, getAllResumen);
router.put('/', checkJwt, update);
router.get('/', checkJwt, getAll);
router.get('/:id', checkJwt, getById);
router.delete('/:id', checkJwt, deleteById);

export default router;