export interface IZScoreInterpretacion {
    id?: number;
    indicador: string;
    edadMesesMin: number;
    edadMesesMax: number;
    zMin?: number;
    zMax?: number;
    incluyeMin: boolean;
    incluyeMax: boolean;
    interpretacion: string;
    anulado?: boolean;
}