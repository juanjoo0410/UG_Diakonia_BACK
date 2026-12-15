import { BaseCRUDService } from "./base-crud.service";
import { ZScoreLMS } from '../models/z-score-lms.model';

export class ZScoreLMSService extends BaseCRUDService<ZScoreLMS> {
    constructor() {
        super(ZScoreLMS);
    }
}