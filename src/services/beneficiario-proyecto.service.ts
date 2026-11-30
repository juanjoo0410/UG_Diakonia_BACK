import { generarCodigo } from '../utils/contadorService';
import sequelize from '../config/db';
import { Transaction } from 'sequelize';
import { BaseCRUDService } from './base-crud.service';
import { IBeneficiarioProyecto } from '../interfaces/beneficiario-proyecto.interface';
import { BeneficiarioProyecto } from '../models/beneficiario-proyecto.model';
import { BeneficiarioProyectoAsignacion } from '../models/beneficiario-proyecto-asignacion.model';
import { Proyecto } from '../models/proyectoModel';

type CreationData = Omit<IBeneficiarioProyecto, 'id' | 'anulado'>;

export class BeneficiarioProyectoService extends BaseCRUDService<BeneficiarioProyecto> {
    constructor() {
        super(BeneficiarioProyecto);
    }

    public async createBeneficiarioProyecto(data: CreationData): Promise<BeneficiarioProyecto> {
        const transaction: Transaction = await sequelize.transaction();
        try {
            const checkIs = await this.ModelClass.findOne({
                where: { identificacion: data.identificacion },
                transaction: transaction,
            });
            if (checkIs) {
                throw new Error('ENTIDAD_EXISTE');
            }
            data.codigo = await generarCodigo('beneficiariosProyecto', transaction);
            const newBeneficiarioProyecto = await this.ModelClass.create(data, { transaction });

            if (data.proyectos && data.proyectos.length > 0) {
                const proyectos = data.proyectos.map(u => ({
                    beneficiarioProyectoId: newBeneficiarioProyecto.id,
                    proyectoId: u.proyectoId
                }));

                await BeneficiarioProyectoAsignacion.bulkCreate(proyectos as any[], { transaction });
            }

            await transaction.commit();
            return newBeneficiarioProyecto;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    public async updateBeneficiarioProyecto(data: IBeneficiarioProyecto): Promise<BeneficiarioProyecto> {
        const transaction: Transaction = await sequelize.transaction();
        try {
            const entityToUpdate = await this.ModelClass.findByPk(data.id, { transaction });
            if (!entityToUpdate) throw new Error('ENTIDAD_NO_ENCONTRADA');

            if (data.identificacion.trim() !== entityToUpdate.identificacion.trim()) {
                const exist = await this.ModelClass.findOne({
                    where: { identificacion: data.identificacion },
                    transaction
                });

                if (exist) throw new Error('COINCIDENCIA_ENTIDAD');
            }

            entityToUpdate.esExtranjero = data.esExtranjero;
            entityToUpdate.identificacion = data.identificacion;
            entityToUpdate.nombres = data.nombres;
            entityToUpdate.apellidos = data.apellidos;
            entityToUpdate.sexo = data.sexo;
            entityToUpdate.fechaNacimiento = data.fechaNacimiento;
            entityToUpdate.estadoCivilId = data.estadoCivilId;
            entityToUpdate.ocupacion = data.ocupacion;
            entityToUpdate.autoidentificacionEtnicaId = data.autoidentificacionEtnicaId;
            entityToUpdate.esDiscapacitado = data.esDiscapacitado;
            entityToUpdate.institucionId = data.institucionId;
            const updatedEntity = await entityToUpdate.save({ transaction });

            if (data.proyectos) {
                await BeneficiarioProyectoAsignacion.update(
                    { anulado: true },
                    {
                        where: { beneficiarioProyectoId: data.id },
                        transaction
                    }
                );

                const proyectosParaCrear: any[] = [];

                for (const proyecto of data.proyectos) {
                    const proyectoExistente = await BeneficiarioProyectoAsignacion.findOne({
                        where: {
                            beneficiarioProyectoId: entityToUpdate.id,
                            proyectoId: proyecto.proyectoId,
                        },
                        transaction
                    });

                    if (proyectoExistente) {
                        await proyectoExistente.update(
                            { anulado: false },
                            { transaction }
                        );
                    } else {
                        const { id, ...restoDenominacion } = proyecto;
                        proyectosParaCrear.push({
                            ...restoDenominacion,
                            beneficiarioProyectoId: entityToUpdate.id,
                            anulado: false
                        });
                    }
                }

                if (proyectosParaCrear.length > 0) {
                    await BeneficiarioProyectoAsignacion.bulkCreate(proyectosParaCrear, { transaction });
                }
            }

            await transaction.commit();
            return entityToUpdate;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    public async updateBeneficiarioProyectoStatus(id: number | string): Promise<BeneficiarioProyecto> {
        const entity = await this.ModelClass.findByPk(id);
        if (!entity) throw new Error('ENTIDAD_NO_ENCONTRADA');

        let newStatus = true;
        if (entity.anulado) newStatus = false;

        entity.anulado = newStatus;
        const updatedEntity = await entity.save();

        return updatedEntity;
    }

    public async getBeneficiarioProyectoById(id: number, transaction?: any): Promise<BeneficiarioProyecto> {
        const entity = await this.ModelClass.findByPk(id, {
            include: [
                {
                    model: BeneficiarioProyectoAsignacion,
                    as: 'proyectos',
                    required: false,
                    where: { anulado: false },
                    include: [
                        {
                            model: Proyecto,
                            as: 'proyecto',
                            attributes: ['idProyecto', 'nombre']
                        }
                    ]
                }
            ],
            transaction
        });

        if (!entity) throw new Error('ENTIDAD_NO_ENCONTRADA');
        return entity;
    }
}