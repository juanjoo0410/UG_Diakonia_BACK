import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db";
import { IBeneficiarioProyectoAsistencia } from "../interfaces/beneficiario-proyecto-asistencia.interface";
import { BeneficiarioProyecto } from "./beneficiario-proyecto.model";
import { Proyecto } from "./proyectoModel";
import { Institucion } from "./institucionModel";
import { IBeneficiarioProyecto } from "../interfaces/beneficiario-proyecto.interface";

export class BeneficiarioProyectoAsistencia extends Model<IBeneficiarioProyectoAsistencia> implements IBeneficiarioProyectoAsistencia {
    public id?: number;
    public beneficiarioProyectoId!: number;
    public semana!: number;
    public fecha!: Date;
    public proyectoId!: number;
    public institucionId?: number | undefined;
    public beneficiarioProyecto?: IBeneficiarioProyecto | undefined;
}

BeneficiarioProyectoAsistencia.init(
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        beneficiarioProyectoId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'beneficiarios_proyectos', key: 'id' } },
        semana: { type: DataTypes.INTEGER, allowNull: false },
        fecha: { type: DataTypes.DATE, allowNull: true },
        proyectoId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'proyectos', key: 'idProyecto' } },
        institucionId: { type: DataTypes.INTEGER, allowNull: true, references: { model: 'instituciones', key: 'idInstitucion' } }
    },
    {
        sequelize,
        tableName: 'beneficiarios_proyectos_asistencias',
        timestamps: true
    }
);

BeneficiarioProyectoAsistencia.belongsTo(BeneficiarioProyecto, { foreignKey: 'beneficiarioProyectoId', as: 'beneficiarioProyecto' });
BeneficiarioProyectoAsistencia.belongsTo(Proyecto, { foreignKey: 'proyectoId', as: 'proyecto' });
BeneficiarioProyectoAsistencia.belongsTo(Institucion, { foreignKey: 'institucionId', as: 'institucion' });