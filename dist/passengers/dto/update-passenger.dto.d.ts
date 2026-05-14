import { CreatePassengerDto } from './create-passenger.dto';
export declare enum PassengerStatus {
    PENDING = "PENDING",
    SCHEDULED = "SCHEDULED",
    PICKED_UP = "PICKED_UP",
    IN_TRANSIT = "IN_TRANSIT",
    DELIVERED = "DELIVERED",
    FAILED = "FAILED",
    SLA_VIOLATED = "SLA_VIOLATED"
}
declare const UpdatePassengerDto_base: import("@nestjs/common").Type<Partial<CreatePassengerDto>>;
export declare class UpdatePassengerDto extends UpdatePassengerDto_base {
    status?: PassengerStatus;
}
export {};
