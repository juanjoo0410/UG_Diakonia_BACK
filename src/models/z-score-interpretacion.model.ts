import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db";
import { IZScoreInterpretacion } from "../interfaces/z-score-interpretacion.interface";

export class ZScoreInterpretacion extends Model<IZScoreInterpretacion> implements IZScoreInterpretacion {
    public id?: number;
    public indicador!: string;
    public edadMesesMin!: number;
    public edadMesesMax!: number;
    public zMin?: number | undefined;
    public zMax?: number | undefined;
    public incluyeMin!: boolean;
    public incluyeMax!: boolean;
    public interpretacion!: string;
    public anulado?: boolean;
}

ZScoreInterpretacion.init(
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        indicador: { type: DataTypes.STRING(25), allowNull: false },
        edadMesesMin: { type: DataTypes.INTEGER, allowNull: false },
        edadMesesMax: { type: DataTypes.INTEGER, allowNull: false },
        zMin: { type: DataTypes.DECIMAL(6, 3), allowNull: true },
        zMax: { type: DataTypes.DECIMAL(6, 3), allowNull: true },
        incluyeMin: { type: DataTypes.BOOLEAN, allowNull: false },
        incluyeMax: { type: DataTypes.BOOLEAN, allowNull: false },
        interpretacion: { type: DataTypes.STRING(120), allowNull: false },
        anulado: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
    },
    {
        sequelize,
        tableName: 'z_score_interpretaciones',
        timestamps: true
    }
);