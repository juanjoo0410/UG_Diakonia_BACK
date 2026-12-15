import { Request, Response } from 'express';
import { handleHttp } from '../utils/handleError';
import { ZScoreInterpretacionService } from '../services/z-score-interpretacion.service';

const service = new ZScoreInterpretacionService();
const entidad = 'Z_SCORE_INTERPRETACION';

export const getAll = async (req: Request, res: Response) => {
    try {
        const response = await service.getAll();
        res.status(200).json({ value: response });
    } catch (error) {
        handleHttp(res, `ERROR_GET_ALL_${entidad}`, error);
    }
};

export const getById = async (req: Request, res: Response) => {
    const idNumber = Number(req.params.id);
    try {
        if (!Number.isInteger(idNumber) || idNumber <= 0) {
            res.status(400).json({
                status: false,
                message: 'El parámetro id debe ser un número válido.'
            });
            return;
        }

        const response = await service.getById(idNumber);

        res.status(200).json({
            status: true,
            value: response
        });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        if (errorMessage === 'ENTIDAD_NO_ENCONTRADA') {
            res.status(404).json({
                status: false,
                message: 'Toma no encontrada.'
            });
            return;
        }

        handleHttp(res, `ERROR_GET_BY_ID_${entidad}`, error);
    }
};