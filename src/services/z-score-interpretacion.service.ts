import { BaseCRUDService } from "./base-crud.service";
import { ZScoreInterpretacion } from '../models/z-score-interpretacion.model';

export class ZScoreInterpretacionService extends BaseCRUDService<ZScoreInterpretacion> {
    constructor() {
        super(ZScoreInterpretacion);
    }    
}