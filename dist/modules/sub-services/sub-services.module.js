"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubServicesModule = void 0;
const common_1 = require("@nestjs/common");
const sub_services_controller_1 = require("./sub-services.controller");
const sub_services_service_1 = require("./sub-services.service");
const admin_sub_services_controller_1 = require("./admin-sub-services.controller");
const prisma_module_1 = require("../../prisma/prisma.module");
let SubServicesModule = class SubServicesModule {
};
exports.SubServicesModule = SubServicesModule;
exports.SubServicesModule = SubServicesModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [
            sub_services_controller_1.SubServicesController,
            admin_sub_services_controller_1.AdminSubServicesController,
        ],
        providers: [sub_services_service_1.SubServicesService],
    })
], SubServicesModule);
//# sourceMappingURL=sub-services.module.js.map