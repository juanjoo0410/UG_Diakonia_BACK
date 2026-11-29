import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db";
import { IBeneficiarioProyectoAsignacion } from "../interfaces/beneficiario-proyecto-asignacion.interface";
import { BeneficiarioProyecto } from "./beneficiario-proyecto.model";
import { Proyecto } from "./proyectoModel";

export class BeneficiarioProyectoAsignacion extends Model<IBeneficiarioProyectoAsignacion> implements IBeneficiarioProyectoAsignacion {
    public id?: number;
    public beneficiarioProyectoId!: number;
    public proyectoId!: number;
    public anulado?: boolean;
}

BeneficiarioProyectoAsignacion.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    beneficiarioProyectoId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'beneficiarios_proyectos', key: 'id' } },
    proyectoId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'proyectos', key: 'idProyecto' } },
    anulado: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
}, {
    sequelize,
    tableName: 'beneficiarios_proyectos_asignaciones',
    timestamps: true
});

BeneficiarioProyecto.hasMany(BeneficiarioProyectoAsignacion, { foreignKey: 'beneficiarioProyectoId', as: 'proyectos' });

BeneficiarioProyectoAsignacion.belongsTo(BeneficiarioProyecto, { foreignKey: 'beneficiarioProyectoId', as: 'beneficiarioProyecto' });
BeneficiarioProyectoAsignacion.belongsTo(Proyecto, { foreignKey: 'proyectoId', as: 'proyecto' });