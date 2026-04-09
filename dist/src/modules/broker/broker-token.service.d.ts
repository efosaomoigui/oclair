import { ConfigService } from '@nestjs/config';
export declare class BrokerTokenService {
    private config;
    private readonly algorithm;
    private readonly key;
    constructor(config: ConfigService);
    encrypt(text: string): string;
    decrypt(encryptedBase64: string): string;
    maskToken(token: string): string;
}
