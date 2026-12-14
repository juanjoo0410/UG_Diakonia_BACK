import sequelize from '../config/db';
import { col, fn, Op, Transaction, where } from "sequelize";
import { BaseCRUDService } from "./base-crud.service";
import { FilterDto } from '../dtos/filter.dto';
import { IBeneficiarioProyectoAntropometria } from '../interfaces/beneficiario-proyecto-antropometria.interface';
import { BeneficiarioProyectoAntropometria } from '../models/beneficiario-proyecto-antropometria.model';
import { AntropometriaDto } from '../dtos/antropometria.dto';
import { ZScoreLMS } from '../models/z-score-lms.model';
import { ZScoreInterpretacion } from '../models/z-score-interpretacion.model';
import { calcularValorDesdeZScore, calcularZScoreLMS } from '../utils/utilsService';
import { ZScoresResultDto } from '../dtos/z-scores-result.dto';

type BeneficiarioProyectoAntropometriaData = Omit<IBeneficiarioProyectoAntropometria, 'id'>;

export class BeneficiarioProyectoAntropometriaService extends BaseCRUDService<BeneficiarioProyectoAntropometria> {
    constructor() {
        super(BeneficiarioProyectoAntropometria);
    }

    public async createBeneficiarioProyectoAntropometria(data: BeneficiarioProyectoAntropometriaData): Promise<BeneficiarioProyectoAntropometria> {
        const transaction: Transaction = await sequelize.transaction();
        try {
            const fechaObj = new Date(data.fecha);
            const date = fechaObj.toISOString().split('T')[0];

            const checkIs = await this.ModelClass.findOne({
                where: {
                    beneficiarioProyectoId: data.beneficiarioProyectoId,
                    [Op.and]: [
                        where(fn('date', col('fecha')), {
                            [Op.eq]: date
                        })
                    ]
                },
                transaction: transaction,
            });
            if (checkIs) {
                throw new Error('TOMA_EXISTE');
            }
            const newToma = await this.ModelClass.create(data, { transaction });

            await transaction.commit();
            return newToma;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    public async updateBeneficiarioProyectoAntropometria(data: IBeneficiarioProyectoAntropometria): Promise<BeneficiarioProyectoAntropometria> {
        const transaction: Transaction = await sequelize.transaction();
        try {
            const tomaToUpdate = await this.ModelClass.findByPk(data.id, { transaction });
            if (!tomaToUpdate) throw new Error('ENTIDAD_NO_ENCONTRADA');

            tomaToUpdate.proyectoId = data.proyectoId;
            tomaToUpdate.edadMeses = data.edadMeses;
            tomaToUpdate.peso = data.peso;
            tomaToUpdate.talla = data.talla;
            tomaToUpdate.imc = data.imc;
            tomaToUpdate.zPesoEdad = data.zPesoEdad;
            tomaToUpdate.interpretacionPesoEdad = data.interpretacionPesoEdad;
            tomaToUpdate.zTallaEdad = data.zTallaEdad;
            tomaToUpdate.interpretacionTallaEdad = data.interpretacionTallaEdad;
            tomaToUpdate.zImcEdad = data.zImcEdad;
            tomaToUpdate.interpretacionImcEdad = data.interpretacionImcEdad;
            const updatedToma = await tomaToUpdate.save({ transaction });

            await transaction.commit();
            return updatedToma;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    public async getAllTomasByDate(filters: FilterDto): Promise<any[]> {
        try {
            const { fechaInicio, fechaFin, beneficiarioProyectoId, proyectoId } = filters;
            const fechaIniFormateada = typeof fechaInicio === 'string'
                ? fechaInicio.split('T')[0]
                : fechaInicio.toISOString().split('T')[0];
            const fechaFinFormateada = typeof fechaFin === 'string'
                ? fechaFin.split('T')[0]
                : fechaFin.toISOString().split('T')[0];

            const result = await sequelize.query(
                'CALL sp_ObtenerTomasBeneficiarios(:beneficiarioProyectoId, :proyectoId, :fechaIniFormateada, :fechaFinFormateada)',
                {
                    replacements: {
                        beneficiarioProyectoId: beneficiarioProyectoId ? Number(beneficiarioProyectoId) : 0,
                        proyectoId: proyectoId ? Number(proyectoId) : 0,
                        fechaIniFormateada,
                        fechaFinFormateada
                    }
                }
            );

            return result;
        } catch (error) {
            throw new Error(`Error en consulta de tomas: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    public async calculateZScores(values: AntropometriaDto): Promise<ZScoresResultDto> {
        try {
            const lmsRows = await ZScoreLMS.findAll({
                where: {
                    anulado: false,
                    sexo: values.sexo,
                    mes: values.edadMeses,
                },
                raw: true,
            });
            if (!lmsRows) throw new Error('LMS_FUERA_RANGO');

            const interpretacionesRows = await ZScoreInterpretacion.findAll({
                where: {
                    edadMesesMin: { [Op.lte]: values.edadMeses },
                    edadMesesMax: { [Op.gte]: values.edadMeses },
                },
                raw: true,
            });
            if (!interpretacionesRows) throw new Error('INTERPRETACIONES_FUERA_RANGO');

            //Calcular zscore peso-edad
            let zPesoEdad: number = 0;
            let interpretacionPesoEdad: string = 'No evaluable para esta edad';
            const lmsPesoEdad = lmsRows.find(a => a.indicador === 'PESO_EDAD');
            const interpretacionesPesoEdad = interpretacionesRows.filter(a => a.indicador === 'PESO_EDAD');
            if (lmsPesoEdad && interpretacionesPesoEdad) {
                zPesoEdad = calcularZScoreLMS(values.peso, lmsPesoEdad.l, lmsPesoEdad.m, lmsPesoEdad.s);
                interpretacionPesoEdad = await this.getInterpretacion(zPesoEdad, interpretacionesPesoEdad);
            }

            //Calcular zscore talla-edad
            let zTallaEdad: number = 0;
            let interpretacionTallaEdad: string = 'No evaluable para esta edad';
            const lmsTallaEdad = lmsRows.find(a => a.indicador === 'TALLA_EDAD');
            const interprestacioneTallaEdad = interpretacionesRows.filter(a => a.indicador === 'TALLA_EDAD');
            if (lmsTallaEdad && interprestacioneTallaEdad) {
                zTallaEdad = calcularZScoreLMS(values.talla, lmsTallaEdad.l, lmsTallaEdad.m, lmsTallaEdad.s);
                interpretacionTallaEdad = await this.getInterpretacion(zTallaEdad, interprestacioneTallaEdad);
            }

            //Calcular zscore imc-edad
            let zImcEdad: number = 0;
            let interpretacionImcEdad: string = 'No evaluable para esta edad';
            const lmsImcEdad = lmsRows.find(a => a.indicador === 'IMC_EDAD');
            const interprestacioneImcEdad = interpretacionesRows.filter(a => a.indicador === 'IMC_EDAD');
            if (lmsImcEdad && interprestacioneImcEdad) {
                zImcEdad = calcularZScoreLMS(values.imc, lmsImcEdad.l, lmsImcEdad.m, lmsImcEdad.s);
                interpretacionImcEdad = await this.getInterpretacion(zImcEdad, interprestacioneImcEdad);
            }

            const result: ZScoresResultDto = {
                zPesoEdad,
                interpretacionPesoEdad,
                zTallaEdad,
                interpretacionTallaEdad,
                zImcEdad,
                interpretacionImcEdad,
            };

            return result;
        } catch (error) {
            throw new Error(`Error en consulta de tomas: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    public async getDataForGraphic(beneficiarioId: number, sexo: string, edadMeses: number, indicador: string, valor: number, zValor: number, mostrarHistorico: boolean): Promise<any> {
        try {
            const lmsRows = await ZScoreLMS.findAll({
                where: {
                    anulado: false,
                    sexo,
                    indicador,
                },
                raw: true,
            });
            if (!lmsRows || lmsRows.length === 0) throw new Error('LIST_EMPTY');

            const ordenadas = [...lmsRows].filter(f => f.m > 0 && f.s > 0).sort((a, b) => a.mes - b.mes);

            const edades: number[] = [];
            const curvas: CurvasECharts = {
                sd3Pos: [],
                sd2Pos: [],
                sd1Pos: [],
                mediana: [],
                sd1Neg: [],
                sd2Neg: [],
                sd3Neg: [],
            };

            for (const fila of ordenadas) {
                edades.push(fila.mes);
                curvas.sd3Pos.push(calcularValorDesdeZScore(3, fila.l, fila.m, fila.s));
                curvas.sd2Pos.push(calcularValorDesdeZScore(2, fila.l, fila.m, fila.s));
                curvas.sd1Pos.push(calcularValorDesdeZScore(1, fila.l, fila.m, fila.s));
                curvas.mediana.push(calcularValorDesdeZScore(0, fila.l, fila.m, fila.s));
                curvas.sd1Neg.push(calcularValorDesdeZScore(-1, fila.l, fila.m, fila.s));
                curvas.sd2Neg.push(calcularValorDesdeZScore(-2, fila.l, fila.m, fila.s));
                curvas.sd3Neg.push(calcularValorDesdeZScore(-3, fila.l, fila.m, fila.s));
            }

            let tomas: any[];
            if (mostrarHistorico) {
                const filasAntropometria: any[] = await BeneficiarioProyectoAntropometria.findAll({
                    where: { beneficiarioProyectoId: beneficiarioId },
                    order: [['fecha', 'ASC']],
                    raw: true,
                });

                tomas = filasAntropometria.map((fila: any) => ({
                    edadMeses: fila.edadMeses ?? null,
                    valor: (indicador === 'PESO_EDAD'
                        ? Number(fila.peso)
                        : (indicador === 'TALLA_EDAD' ? Number(fila.talla) : Number(fila.imc))) ?? null,
                    zValor: (indicador === 'PESO_EDAD'
                        ? Number(fila.zPesoEdad) ?? null
                        : (indicador === 'TALLA_EDAD' ? Number(fila.zTallaEdad) : Number(fila.zImcEdad))) ?? null,
                    interpretacion: (indicador === 'PESO_EDAD'
                        ? fila.interpretacionPesoEdad
                        : (indicador === 'TALLA_EDAD' ? fila.interpretacionTallaEdad : fila.interpretacionImcEdad)) ?? null,
                    fecha: fila.fecha ?? null,
                }));
            } else {
                tomas = [
                    {
                        edadMeses,
                        valor,
                        zValor,
                        interpretacion: null,
                        fecha: null,
                    },
                ];
            }

            return {
                indicador,
                sexo,
                yAxisLabel: ETIQUETA_EJE_Y[indicador],
                edades,
                curvas,
                tomas
            };
        } catch (error) {
            throw new Error(`Error en consulta de tomas: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    private async getInterpretacion(zScore: number, reglas: ZScoreInterpretacion[]): Promise<string> {
        const z = Number(zScore.toFixed(3));
        const match = reglas.find((regla) => {
            const zMin = regla.zMin !== null ? Number(regla.zMin) : null;
            const zMax = regla.zMax !== null ? Number(regla.zMax) : null;
            const incMin = Boolean(regla.incluyeMin);
            const incMax = Boolean(regla.incluyeMax);

            const cumpleMin =
                zMin === null ? true : incMin ? z >= zMin : z > zMin;
            const cumpleMax =
                zMax === null ? true : incMax ? z <= zMax : z < zMax;

            return cumpleMin && cumpleMax;
        });

        return match ? match.interpretacion : '';
    }

    public async getSeguimientoNutricionalResumen(filters: FilterDto): Promise<any[]> {
        try {
            const { periodo } = filters;

            const result = await sequelize.query(
                'CALL sp_ObtenerSeguimientoNutricionalResumen(:periodo)',
                {
                    replacements: {
                        periodo,
                    }
                }
            );

            return result;
        } catch (error) {
            throw new Error(`Error en consulta de seguimiento nutricional: ${error instanceof Error ? error.message : String(error)}`);
        }
    }
}

export interface CurvasECharts {
    sd3Pos: number[];
    sd2Pos: number[];
    sd1Pos: number[];
    mediana: number[];
    sd1Neg: number[];
    sd2Neg: number[];
    sd3Neg: number[];
}

const ETIQUETA_EJE_Y: Record<string, string> = {
    PESO_EDAD: 'Peso (kg)',
    TALLA_EDAD: 'Talla (cm)',
    IMC_EDAD: 'IMC (kg/m²)',
};