import { ConfigService } from '@nestjs/config';
export declare class ArcgisAuthService {
    private readonly config;
    private readonly logger;
    private cache;
    constructor(config: ConfigService);
    getToken(): Promise<string>;
    generateTokenForUser(username: string, password: string): Promise<{
        token: string;
        expires: number;
    }>;
}
