import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db";
import { BeneficiarioProyecto } from "./beneficiario-proyecto.model";
import { Proyecto } from "./proyectoModel";
import { IBeneficiarioProyecto } from "../interfaces/beneficiario-proyecto.interface";
import { IBeneficiarioProyectoAntropometria } from "../interfaces/beneficiario-proyecto-antropometria.interface";

export class BeneficiarioProyectoAntropometria extends Model<IBeneficiarioProyectoAntropometria> implements IBeneficiarioProyectoAntropometria {
    public id?: number;
    public beneficiarioProyectoId!: number;
    public semana!: number;
    public fecha!: Date;
    public proyectoId!: number;
    public sexo!: string;
    public edadMeses!: number;
    public peso!: number;
    public talla!: number;
    public imc!: number;
    public zPesoEdad!: number;
    public interpretacionPesoEdad!: string;
    public zTallaEdad!: number;
    public interpretacionTallaEdad!: string;
    public zImcEdad!: number;
    public interpretacionImcEdad!: string;

    public beneficiarioProyecto?: IBeneficiarioProyecto | undefined;
}

BeneficiarioProyectoAntropometria.init(
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        beneficiarioProyectoId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'beneficiarios_proyectos', key: 'id' } },
        semana: { type: DataTypes.INTEGER, allowNull: false },
        fecha: { type: DataTypes.DATE, allowNull: true },
        proyectoId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'proyectos', key: 'idProyecto' } },
        sexo: { type: DataTypes.STRING(1), allowNull: false },
        edadMeses: { type: DataTypes.INTEGER, allowNull: false },
        peso: { type: DataTypes.DECIMAL(6, 2), allowNull: false },
        talla: { type: DataTypes.DECIMAL(6, 2), allowNull: false },
        imc: { type: DataTypes.DECIMAL(6, 2), allowNull: false },
        zPesoEdad: { type: DataTypes.DECIMAL(6, 3), allowNull: false },
        interpretacionPesoEdad: { type: DataTypes.STRING(120), allowNull: false },
        zTallaEdad: { type: DataTypes.DECIMAL(6, 3), allowNull: false },
        interpretacionTallaEdad: { type: DataTypes.STRING(120), allowNull: false },
        zImcEdad: { type: DataTypes.DECIMAL(6, 3), allowNull: false },
        interpretacionImcEdad: { type: DataTypes.STRING(120), allowNull: false },
    },
    {
        sequelize,
        tableName: 'beneficiarios_proyectos_antropometria',
        timestamps: true
    }
);

BeneficiarioProyectoAntropometria.belongsTo(BeneficiarioProyecto, { foreignKey: 'beneficiarioProyectoId', as: 'beneficiarioProyecto' });
BeneficiarioProyectoAntropometria.belongsTo(Proyecto, { foreignKey: 'proyectoId', as: 'proyecto' });