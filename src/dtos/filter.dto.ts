export interface FilterDto {
    fechaInicio: string | Date;
    fechaFin: string | Date;
    periodo: number;
    cajaBancoId: number;
    bodegaId: number;
    productoId: number;
    empresaPatrocinadoraId: number;
    beneficiarioProyectoId: number;
    proyectoId: number;
    institucionId: number;
}