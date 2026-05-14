import type { Request } from 'express';
import { RoutingService } from './routing.service';
import { SolveVrpDto } from './dto/vrp.dto';
export declare class VrpController {
    private readonly svc;
    constructor(svc: RoutingService);
    solveVrp(req: Request, dto: SolveVrpDto): Promise<import("../arcgis/arcgis-vrp.service").VrpSolveResult>;
}
