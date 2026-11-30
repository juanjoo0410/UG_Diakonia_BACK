import { IBeneficiarioProyecto } from "./beneficiario-proyecto.interface";

export interface IBeneficiarioProyectoAsistencia{
    id?: number;
    beneficiarioProyectoId: number;
    semana: number;
    fecha: Date;    
    proyectoId: number;
    institucionId?: number;
    beneficiarioProyecto?: IBeneficiarioProyecto;
}