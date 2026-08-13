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
exports.SubServicesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let SubServicesService = class SubServicesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.subService.findMany({
            orderBy: { order: 'asc' },
        });
    }
    async findOne(id) {
        return this.prisma.subService.findUnique({
            where: { id },
        });
    }
    async create(dto) {
        return this.prisma.subService.create({
            data: {
                ...dto,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        });
    }
    async update(id, dto) {
        return this.prisma.subService.update({
            where: { id },
            data: {
                ...dto,
                updatedAt: new Date(),
            },
        });
    }
    async remove(id) {
        return this.prisma.subService.delete({
            where: { id },
        });
    }
};
exports.SubServicesService = SubServicesService;
exports.SubServicesService = SubServicesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SubServicesService);
//# sourceMappingURL=sub-services.service.js.map