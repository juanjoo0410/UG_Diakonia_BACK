import sequelize from '../config/db';
import { col, fn, Op, Transaction, where } from "sequelize";
import { IBeneficiarioProyectoAsistencia } from "../interfaces/beneficiario-proyecto-asistencia.interface";
import { BeneficiarioProyectoAsistencia } from "../models/beneficiario-proyecto-asistencia.model";
import { BaseCRUDService } from "./base-crud.service";
import { FilterDto } from '../dtos/filter.dto';

type BeneficiarioProyectoAsistenciaData = Omit<IBeneficiarioProyectoAsistencia, 'id'>;

export class BeneficiarioProyectoAsistenciaService extends BaseCRUDService<BeneficiarioProyectoAsistencia> {
    constructor() {
        super(BeneficiarioProyectoAsistencia);
    }

    public async createBeneficiarioProyectoAsistencia(data: BeneficiarioProyectoAsistenciaData): Promise<BeneficiarioProyectoAsistencia> {
        const transaction: Transaction = await sequelize.transaction();
        try {
            const fechaObj = new Date(data.fecha);
            const dateAsistencia = fechaObj.toISOString().split('T')[0];

            const checkIs = await this.ModelClass.findOne({
                where: {
                    beneficiarioProyectoId: data.beneficiarioProyectoId,
                    [Op.and]: [
                        where(fn('date', col('fecha')), {
                            [Op.eq]: dateAsistencia
                        })
                    ]
                },
                transaction: transaction,
            });
            if (checkIs) {
                throw new Error('ASISTENCIA_EXISTE');
            }
            const newAsistencia = await this.ModelClass.create(data, { transaction });
            await transaction.commit();
            return newAsistencia;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    public async updateBeneficiarioProyectoAsistencia(data: IBeneficiarioProyectoAsistencia): Promise<BeneficiarioProyectoAsistencia> {
        const transaction: Transaction = await sequelize.transaction();
        try {
            const asistenciaToUpdate = await this.ModelClass.findByPk(data.id, { transaction });
            if (!asistenciaToUpdate) throw new Error('ENTIDAD_NO_ENCONTRADA');

            asistenciaToUpdate.proyectoId = data.proyectoId;
            asistenciaToUpdate.institucionId = data.institucionId;
            const updatedVoluntario = await asistenciaToUpdate.save({ transaction });

            await transaction.commit();
            return updatedVoluntario;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    public async getAllAsistenciasByDate(filters: FilterDto): Promise<any[]> {
        try {
            const { fechaInicio, fechaFin, beneficiarioProyectoId, proyectoId } = filters;
            const fechaIniFormateada = typeof fechaInicio === 'string'
                ? fechaInicio.split('T')[0]
                : fechaInicio.toISOString().split('T')[0];
            const fechaFinFormateada = typeof fechaFin === 'string'
                ? fechaFin.split('T')[0]
                : fechaFin.toISOString().split('T')[0];

            const result = await sequelize.query(
                'CALL sp_ObtenerAsistenciasBeneficiarios(:beneficiarioProyectoId, :proyectoId, :fechaIniFormateada, :fechaFinFormateada)',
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
            throw new Error(`Error en consulta de asistencias: ${error instanceof Error ? error.message : String(error)}`);
        }
    }
}