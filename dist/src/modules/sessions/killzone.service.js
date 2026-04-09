"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KillzoneService = void 0;
const common_1 = require("@nestjs/common");
let KillzoneService = class KillzoneService {
    isKillzone() {
        const hour = new Date().getUTCHours();
        if (hour >= 7 && hour < 10)
            return true;
        if (hour >= 12 && hour < 15)
            return true;
        if (hour >= 15 && hour < 17)
            return true;
        return false;
    }
};
exports.KillzoneService = KillzoneService;
exports.KillzoneService = KillzoneService = __decorate([
    (0, common_1.Injectable)()
], KillzoneService);
//# sourceMappingURL=killzone.service.js.map