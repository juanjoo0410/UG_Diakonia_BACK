import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db";
import { IZScoreLMS } from "../interfaces/z-score-lms.interface";

export class ZScoreLMS extends Model<IZScoreLMS> implements IZScoreLMS {
    public id?: number;
    public indicador!: string;
    public sexo!: string;
    public mes!: number;
    public l!: number;
    public m!: number;
    public s!: number;
    public anulado?: boolean;
}

ZScoreLMS.init(
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        indicador: { type: DataTypes.STRING(25), allowNull: false },
        sexo: { type: DataTypes.STRING(1), allowNull: false },
        mes: { type: DataTypes.INTEGER, allowNull: false },
        l: { type: DataTypes.DECIMAL(12, 6), allowNull: false },
        m: { type: DataTypes.DECIMAL(12, 6), allowNull: false },
        s: { type: DataTypes.DECIMAL(12, 6), allowNull: false },
        anulado: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
    },
    {
        sequelize,
        tableName: 'z_score_lms',
        timestamps: true
    }
);