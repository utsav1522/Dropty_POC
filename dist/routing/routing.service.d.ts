import { ArcgisVrpService } from '../arcgis/arcgis-vrp.service';
import { SolveVrpDto } from './dto/vrp.dto';
export declare class RoutingService {
    private readonly vrpSvc;
    constructor(vrpSvc: ArcgisVrpService);
    solveVrp(dto: SolveVrpDto, token: string): Promise<import("../arcgis/arcgis-vrp.service").VrpSolveResult>;
}
