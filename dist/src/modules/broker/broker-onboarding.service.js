"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var BrokerOnboardingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrokerOnboardingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const broker_token_service_1 = require("./broker-token.service");
const mock_broker_adapter_service_1 = require("./mock-broker-adapter.service");
const enums_1 = require("../../common/enums");
let BrokerOnboardingService = BrokerOnboardingService_1 = class BrokerOnboardingService {
    prisma;
    tokenService;
    adapter;
    logger = new common_1.Logger(BrokerOnboardingService_1.name);
    constructor(prisma, tokenService, adapter) {
        this.prisma = prisma;
        this.tokenService = tokenService;
        this.adapter = adapter;
    }
    async onboard(brokerName, credentials) {
        let broker = await this.prisma.broker.findUnique({ where: { name: brokerName } });
        if (!broker) {
            broker = await this.prisma.broker.create({ data: { name: brokerName } });
        }
        const encryptedKey = this.tokenService.encrypt(credentials.key);
        const encryptedSecret = this.tokenService.encrypt(credentials.secret);
        const encryptedPassphrase = credentials.passphrase ? this.tokenService.encrypt(credentials.passphrase) : null;
        const status = await this.adapter.validateCredentials(credentials);
        if (status !== enums_1.BrokerConnectionStatus.CONNECTED) {
            throw new common_1.BadRequestException('Invalid broker credentials');
        }
        await this.prisma.brokerCredentials.upsert({
            where: { brokerId: broker.id },
            update: {
                encryptedKey,
                encryptedSecret,
                passphrase: encryptedPassphrase,
            },
            create: {
                brokerId: broker.id,
                encryptedKey,
                encryptedSecret,
                passphrase: encryptedPassphrase,
            },
        });
        const connection = await this.prisma.brokerConnection.create({
            data: {
                brokerId: broker.id,
                status: enums_1.BrokerConnectionStatus.CONNECTED,
                lastSyncAt: new Date(),
            },
        });
        const accountInfo = await this.adapter.getAccountInfo(credentials);
        await this.prisma.brokerAccount.upsert({
            where: { accountId: accountInfo.accountId },
            update: {
                balance: accountInfo.balance,
                currency: accountInfo.currency,
            },
            create: {
                brokerId: broker.id,
                accountId: accountInfo.accountId,
                balance: accountInfo.balance,
                currency: accountInfo.currency,
            },
        });
        return { connectionId: connection.id, status: connection.status };
    }
};
exports.BrokerOnboardingService = BrokerOnboardingService;
exports.BrokerOnboardingService = BrokerOnboardingService = BrokerOnboardingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        broker_token_service_1.BrokerTokenService,
        mock_broker_adapter_service_1.MockBrokerAdapter])
], BrokerOnboardingService);
//# sourceMappingURL=broker-onboarding.service.js.map