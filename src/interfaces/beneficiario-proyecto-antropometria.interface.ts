import { IBeneficiarioProyecto } from "./beneficiario-proyecto.interface";

export interface IBeneficiarioProyectoAntropometria {
    id?: number;
    beneficiarioProyectoId: number;
    semana: number;
    fecha: Date;
    proyectoId: number;
    sexo: string;
    edadMeses: number;
    peso: number;
    talla: number;
    imc: number;
    zPesoEdad: number;
    interpretacionPesoEdad: string;
    zTallaEdad: number;
    interpretacionTallaEdad: string;
    zImcEdad: number;
    interpretacionImcEdad: string;
    beneficiarioProyecto?: IBeneficiarioProyecto;
}