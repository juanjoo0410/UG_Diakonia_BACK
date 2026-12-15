import { Request, Response } from 'express';
import { handleHttp } from '../utils/handleError';
import { registrarBitacora } from '../utils/bitacoraService';
import { FilterDto } from '../dtos/filter.dto';
import { BeneficiarioProyectoAntropometriaService } from '../services/beneficiario-proyecto-antropometria.service';
import { IBeneficiarioProyectoAntropometria } from '../interfaces/beneficiario-proyecto-antropometria.interface';
import { AntropometriaDto } from '../dtos/antropometria.dto';

const service = new BeneficiarioProyectoAntropometriaService();
const entidad = 'BENEFICIARIO_PROYECTO_ANTROPOMETRIA';

export const create = async (
    req: Request<{}, {}, IBeneficiarioProyectoAntropometria> & { user?: any },
    res: Response
) => {
    const data: IBeneficiarioProyectoAntropometria = req.body;
    try {
        const newToma = await service.createBeneficiarioProyectoAntropometria(data);
        res.status(201).json({
            status: true,
            message: 'Toma de medida antropométrica agregada exitosamente.',
            value: newToma
        });
        await registrarBitacora(req, 'CREACIÓN', entidad, `Se creó la toma de medida antropométrica de ${data.beneficiarioProyecto?.apellidos ?? ''}.`);
    } catch (error) {
        if (error instanceof Error) {
            if (error.message === 'TOMA_EXISTE') {
                res.status(400).json({
                    status: false,
                    message: 'La toma de medida antropométrica ya fue registrada con anterioridad en la fecha establecida.'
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
    req: Request<{}, {}, IBeneficiarioProyectoAntropometria> & { user?: any },
    res: Response
) => {
    const data: IBeneficiarioProyectoAntropometria = req.body;
    try {
        const updatedToma = await service.updateBeneficiarioProyectoAntropometria(data);
        res.status(200).json({
            status: true,
            message: 'Datos de toma de medición antropométrica actualizados exitosamente',
            value: updatedToma
        });

        await registrarBitacora(req, 'MODIFICACIÓN', entidad, `Se actualizó información de la toma de medición antropométrica ${updatedToma.id}.`);

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);

        if (errorMessage === 'ENTIDAD_NO_ENCONTRADA') {
            res.status(404).json({
                status: false,
                message: 'Toma de medición antropométrica no encontrada.'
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

        await registrarBitacora(req, 'ELIMINACIÓN', 'Antropometría', `Se eliminó la toma de medición antropométrica ID: ${id}`);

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

        handleHttp(res, 'ERROR_DELETE_TOMA', error);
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
        const response = await service.getAllTomasByDate(filters);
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
        const response = await service.getSeguimientoNutricionalResumen(filters);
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
        const tomas = await service.getAll();
        res.status(200).json({ value: tomas });
    } catch (error) {
        handleHttp(res, 'ERROR_GET_ALL_TOMAS', error);
    }
};

export const getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const toma = await service.getById(id);
        if (!toma) {
            res.status(404).json({
                status: false,
                message: 'Toma de medición antropométrica no encontrada'
            });
            return;
        }
        res.status(200).json({
            status: true,
            value: toma
        });
    } catch (error) {
        handleHttp(res, `ERROR_GET_BY_ID_TOMA`, error);
    }
};

export const calculateZScores = async (
    req: Request<{}, {}, AntropometriaDto>,
    res: Response
) => {
    const values: AntropometriaDto = req.body;

    if (values.sexo !== 'M' && values.sexo !== 'F') {
        res.status(400).json({
            status: false,
            message: 'Se requiere un valor de sexo F o M.'
        });
        return;
    }

    if (Number(values.peso) <= 0 || Number(values.talla) <= 0 || Number(values.imc) <= 0) {
        res.status(400).json({
            status: false,
            message: 'Se requiere que los valores de peso, talla e IMC sean mayores a 0.'
        });
        return;
    }

    try {
        const response = await service.calculateZScores(values);
        res.status(200).json({
            status: true,
            value: response
        });
    } catch (error) {
        if (error instanceof Error) {
            if (error.message === 'LMS_FUERA_RANGO') {
                res.status(400).json({
                    status: false,
                    message: 'No existen valores LMS para el rango de edad establecido.'
                });
                return;
            }

            if (error.message === 'INTERPRETACIONES_FUERA_RANGO') {
                res.status(400).json({
                    status: false,
                    message: 'No existen interpretaciones para el rango de edad establecido.'
                });
                return;
            }

            return handleHttp(res, `ERROR_CALCULATE_ZSCORES`, error);
        } else {
            return handleHttp(res, `ERROR_CALCULATE_ZSCORES_UNKNOWN`, String(error));
        }
    }
};

export const getDataForGraphic = async (
    req: Request<{}, {}, any>,
    res: Response
) => {
    const values = req.body;

    if (values.sexo !== 'M' && values.sexo !== 'F') {
        res.status(400).json({
            status: false,
            message: 'Se requiere un valor de sexo F o M.'
        });
        return;
    }

    if (values.indicador !== 'PESO_EDAD' && values.indicador !== 'TALLA_EDAD' && values.indicador !== 'IMC_EDAD') {
        res.status(400).json({
            status: false,
            message: 'Se requiere un valor de indicador válido.'
        });
        return;
    }

    if (!values.mostrarHistorico) {
        if (Number(values.edadMeses) < 0 || Number(values.valor) <= 0 || Number(values.zValor) === 0) {
            res.status(400).json({
                status: false,
                message: 'Se requiere que los valores sean distintos a 0.'
            });
            return;
        }
    }

    const beneficiarioId = Number(values.beneficiarioId);
    const sexo: string = values.sexo;
    const edadMeses = Number(values.edadMeses);
    const indicador: string = values.indicador;
    const valor = Number(values.valor);
    const zValor = Number(values.zValor);
    const mostrarHistorico = Boolean(values.mostrarHistorico);

    try {
        const response = await service.getDataForGraphic(beneficiarioId, sexo, edadMeses, indicador, valor, zValor, mostrarHistorico);
        res.status(200).json({
            status: true,
            value: response
        });
    } catch (error) {
        if (error instanceof Error) {
            if (error.message === 'LIST_EMPTY') {
                res.status(400).json({
                    status: false,
                    message: 'No existe una lista de parametros LMS para el indicador.'
                });
                return;
            }

            return handleHttp(res, `ERROR_GET_DATA_GRAPHIC`, error);
        } else {
            return handleHttp(res, `ERROR_GET_DATA_GRAPHIC_UNKNOWN`, String(error));
        }
    }
};