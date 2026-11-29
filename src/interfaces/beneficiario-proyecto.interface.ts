import { IBaseMaster } from "./base-master.interface";
import { IBeneficiarioProyectoAsignacion } from "./beneficiario-proyecto-asignacion.interface";

export interface IBeneficiarioProyecto {
    id?: number;
    codigo: string;
    esExtranjero: boolean;
    identificacion: string;
    nombres: string;
    apellidos: string;
    sexo: string;
    fechaNacimiento: Date;
    estadoCivilId: number;
    ocupacion: string;
    autoidentificacionEtnicaId: number;
    esDiscapacitado: boolean;
    institucionId?: number;
    anulado?: boolean;
    proyectos?: IBeneficiarioProyectoAsignacion[];
}