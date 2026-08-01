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
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomepageServicesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let HomepageServicesService = class HomepageServicesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        const data = await this.prisma.homepageService.findMany({
            orderBy: { order: 'asc' },
            include: { Service: true },
        });
        return data.map((item) => ({
            id: item.id,
            serviceId: item.serviceId,
            slug: item.Service.slug,
            title: item.title || item.Service.title,
            shortDescription: item.shortDescription || item.Service.shortDescription,
            description: item.description || item.Service.description,
            features: item.features,
            image1: item.image1,
            image2: item.image2,
            cta: item.cta || 'Learn More',
            order: item.order,
        }));
    }
};
exports.HomepageServicesService = HomepageServicesService;
exports.HomepageServicesService = HomepageServicesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HomepageServicesService);
//# sourceMappingURL=homepage-services.service.js.map