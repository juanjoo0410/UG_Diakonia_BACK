import { Request, Response } from 'express';
import { handleHttp } from '../utils/handleError';
import { registrarBitacora } from '../utils/bitacoraService';
import { IBeneficiarioProyectoAsistencia } from "../interfaces/beneficiario-proyecto-asistencia.interface";
import { BeneficiarioProyectoAsistenciaService } from "../services/beneficiario-proyecto-asistencia.service";
import { BeneficiarioProyectoAsistencia } from '../models/beneficiario-proyecto-asistencia.model';
import { FilterDto } from '../dtos/filter.dto';

const service = new BeneficiarioProyectoAsistenciaService();
const entidad = 'BENEFICIARIO_PROYECTO_ASISTENCIA';

export const create = async (
    req: Request<{}, {}, IBeneficiarioProyectoAsistencia> & { user?: any },
    res: Response
) => {
    const data: IBeneficiarioProyectoAsistencia = req.body;
    try {
        const newAsistencia: BeneficiarioProyectoAsistencia = await service.createBeneficiarioProyectoAsistencia(data);
        res.status(201).json({
            status: true,
            message: 'Asistencia agregada exitosamente.',
            value: newAsistencia
        });
        await registrarBitacora(req, 'CREACIÓN', entidad, `Se creó la asistencia de ${data.beneficiarioProyecto?.apellidos ?? ''}.`);
    } catch (error) {
        if (error instanceof Error) {
            if (error.message === 'ASISTENCIA_EXISTE') {
                res.status(400).json({
                    status: false,
                    message: 'El beneficiario ya fue registrado con anterioridad en la fecha establecida.'
                });
                return;
            }
            return handleHttp(res, `ERROR_POST_${entidad}`, error);
        } else {
            return handleHttp(res, `ERROR_POST_${entidad}_UNKNOWN`, String(error));
        }
    }
};

export const update = async (
    req: Request<{}, {}, IBeneficiarioProyectoAsistencia> & { user?: any },
    res: Response
) => {
    const asistenciaData: IBeneficiarioProyectoAsistencia = req.body;
    try {
        const updatedAsistencia = await service.updateBeneficiarioProyectoAsistencia(asistenciaData);
        res.status(200).json({
            status: true,
            message: 'Datos de asistencia actualizados exitosamente',
            value: updatedAsistencia
        });

        await registrarBitacora(req, 'MODIFICACIÓN', entidad, `Se actualizó información de la asistencia ${updatedAsistencia.id}.`);

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);

        if (errorMessage === 'ENTIDAD_NO_ENCONTRADA') {
            res.status(404).json({
                status: false,
                message: 'Asistencia no encontrada.'
            });
            return;
        }

        return handleHttp(res, `ERROR_PUT_${entidad}`, error);
    }
};

export const deleteById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await service.delete(id);

        if (result === 0) {
            res.status(404).json({
                status: false,
                message: "No se encontró el registro para eliminar."
            });
            return;
        }

        await registrarBitacora(req, 'ELIMINACIÓN', 'Asistencia', `Se eliminó la asistencia ID: ${id}`);

        res.status(200).json({
            status: true,
            message: "Registro eliminado permanentemente."
        });

    } catch (error: any) {
        if (error.name === 'SequelizeForeignKeyConstraintError') {
            res.status(409).json({
                status: false,
                message: "No se puede eliminar: el registro está siendo usado en otras tablas."
            });
        }

        handleHttp(res, 'ERROR_DELETE_ASISTENCIA', error);
    }
};

export const getAllByDate = async (
    req: Request<{}, {}, FilterDto>,
    res: Response
) => {
    const filters: FilterDto = req.body;

    if (!filters.fechaInicio || !filters.fechaFin) {
        res.status(400).json({
            status: false,
            message: 'Se requieren fechaInicio y fechaFin para la consulta.'
        });
        return;
    }

    try {
        const response = await service.getAllAsistenciasByDate(filters);
        res.status(200).json({
            status: true,
            value: response
        });
    } catch (error) {
        return handleHttp(res, `ERROR_GET_${entidad}`, error);
    }
};

export const getAllSemanalesByPeriodo = async (
    req: Request<{}, {}, FilterDto>,
    res: Response
) => {
    const filters: FilterDto = req.body;

    try {
        const response = await service.getAllAsistenciasSemanalesByPeriodo(filters);
        res.status(200).json({
            status: true,
            value: response
        });
    } catch (error) {
        return handleHttp(res, `ERROR_GET_${entidad}`, error);
    }
};

export const getAllResumen = async (
    req: Request<{}, {}, FilterDto>,
    res: Response
) => {
    const filters: FilterDto = req.body;

    try {
        const response = await service.getAllAsistenciasResumen(filters);
        res.status(200).json({
            status: true,
            value: response
        });
    } catch (error) {
        return handleHttp(res, `ERROR_GET_${entidad}`, error);
    }
};

export const getAll = async (req: Request, res: Response) => {
    try {
        const asistencias = await service.getAll();
        res.status(200).json({ value: asistencias });
    } catch (error) {
        handleHttp(res, 'ERROR_GET_ALL_ASISTENCIAS', error);
    }
};

export const getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const asistencia = await service.getById(id);
        if (!asistencia) {
            res.status(404).json({
                status: false,
                message: 'Asistencia no encontrada'
            });
            return;
        }
        res.status(200).json({
            status: true,
            value: asistencia
        });
    } catch (error) {
        handleHttp(res, `ERROR_GET_BY_ID_${entidad}`, error);
    }
};

export const importJson = async (req: Request, res: Response) => {
    try {
        const data = req.body;
        const result = await service.importAsistenciasJson(data);

        await registrarBitacora(req, 'CREACIÓN', 'Asistencias de beneficiarios', `Importación desde Excel`);

        res.status(201).json(result);
    } catch (error: any) {
        const msg = error.message;

        if (msg.includes('inválid') || msg.includes('registrada')) {
            res.status(400).json({
                status: false,
                message: msg
            });
            return;
        }

        handleHttp(res, 'ERROR_POST_IMPORT', error);
    }
};