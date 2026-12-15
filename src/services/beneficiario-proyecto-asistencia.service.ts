import sequelize from '../config/db';
import { col, fn, Op, Transaction, where } from "sequelize";
import { IBeneficiarioProyectoAsistencia } from "../interfaces/beneficiario-proyecto-asistencia.interface";
import { BeneficiarioProyectoAsistencia } from "../models/beneficiario-proyecto-asistencia.model";
import { BaseCRUDService } from "./base-crud.service";
import { FilterDto } from '../dtos/filter.dto';
import { BeneficiarioProyecto } from '../models/beneficiario-proyecto.model';
import { Institucion } from '../models/institucionModel';
import { Proyecto } from '../models/proyectoModel';
import { getNumeroSemana, limpiarTildes, normalizarFecha } from '../utils/utilsService';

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

            const beneficiarioToUpdate = await BeneficiarioProyecto.findByPk(data.beneficiarioProyectoId, { transaction });
            if (beneficiarioToUpdate) {
                const hasInstitucionChanged = (beneficiarioToUpdate.institucionId ?? null) !== (data.institucionId ?? null);
                if (hasInstitucionChanged) {
                    beneficiarioToUpdate.institucionId = data.institucionId;
                    await beneficiarioToUpdate.save({ transaction });
                }
            }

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

            const beneficiarioToUpdate = await BeneficiarioProyecto.findByPk(data.beneficiarioProyectoId, { transaction });
            if (beneficiarioToUpdate) {
                const hasInstitucionChanged = (beneficiarioToUpdate.institucionId ?? null) !== (data.institucionId ?? null);
                if (hasInstitucionChanged) {
                    beneficiarioToUpdate.institucionId = data.institucionId;
                    await beneficiarioToUpdate.save({ transaction });
                }
            }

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

    public async getAllAsistenciasSemanalesByPeriodo(filters: FilterDto): Promise<any[]> {
        try {
            const { periodo, beneficiarioProyectoId, proyectoId } = filters;

            const result = await sequelize.query(
                'CALL sp_ObtenerAsistenciasBeneficiariosSemanalesPorPeriodo(:beneficiarioProyectoId, :proyectoId, :periodo)',
                {
                    replacements: {
                        beneficiarioProyectoId: beneficiarioProyectoId ? Number(beneficiarioProyectoId) : 0,
                        proyectoId: proyectoId ? Number(proyectoId) : 0,
                        periodo,
                    }
                }
            );

            return result;
        } catch (error) {
            throw new Error(`Error en consulta de asistencias: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    public async getAllAsistenciasResumen(filters: FilterDto): Promise<any[]> {
        try {
            const { periodo, institucionId } = filters;

            const result = await sequelize.query(
                'CALL sp_ObtenerAsistenciasBeneficiariosResumen(:institucionId, :periodo)',
                {
                    replacements: {
                        institucionId: institucionId ? Number(institucionId) : 0,
                        periodo,
                    }
                }
            );

            return result;
        } catch (error) {
            throw new Error(`Error en consulta de asistencias: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    public async importAsistenciasJson(data: any[]): Promise<any> {
        const transaction = await sequelize.transaction();

        try {
            const [beneficiarios] = await Promise.all([BeneficiarioProyecto.findAll({ where: { anulado: false } })]);

            const [proyectos] = await Promise.all([Proyecto.findAll({ where: { estado: true } })]);
            const mapProyecto = new Map(proyectos.map(t => [limpiarTildes(t.nombre), t.idProyecto]));

            let count = 0;
            for (const row of data) {
                count += 1;
                const fecha = normalizarFecha(row.fecha);
                const semana = getNumeroSemana(fecha.toDateString());

                //Beneficiario
                const identificacion = String(row.identificacion || '').trim();
                if (identificacion === '') throw new Error(`Beneficiario con cédula inválida. FILA EXCEL: ${count}`);

                let beneficiario = beneficiarios.find(a => a.identificacion === identificacion);
                if (!beneficiario) throw new Error(`Beneficiario inválido. FILA EXCEL: ${count}`);
                const beneficiarioProyectoId = beneficiario.id ?? 0;
                const institucionId = beneficiario.institucionId;

                const asistencia = await this.ModelClass.findOne({
                    where: {
                        [Op.and]: [
                            where(fn('DATE', col('fecha')), fecha),
                            { beneficiarioProyectoId },
                        ],
                    }
                });
                if (asistencia) throw new Error(`Asistencia ya fue registrada. FILA EXCEL: ${count}`);

                //Proyecto
                let proyectoName = row.proyecto?.toUpperCase().trim() ?? '';
                const proyectoId = mapProyecto.get(limpiarTildes(proyectoName));
                if (!proyectoId) throw new Error(`Proyecto '${proyectoName}' inválido. FILA EXCEL: ${count}`);

                //Insertar asistencia
                await this.ModelClass.create({
                    beneficiarioProyectoId,
                    semana,
                    fecha,
                    proyectoId,
                    institucionId
                }, { transaction });
            }

            await transaction.commit();
            return { status: true, message: 'Proceso finalizado' };

        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }
}