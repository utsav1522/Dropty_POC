import { ArcgisAuthService } from '../arcgis/arcgis-auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authSvc;
    constructor(authSvc: ArcgisAuthService);
    getToken(dto: LoginDto): Promise<{
        token: string;
        expires: number;
        expiresIn: string;
    }>;
    status(): {
        configured: boolean;
        message: string;
    };
}
