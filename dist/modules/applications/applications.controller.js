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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const applications_service_1 = require("./applications.service");
const application_dto_1 = require("./dto/application.dto");
const supabase_service_1 = require("../../supabase/supabase.service");
const auth_guard_1 = require("../auth/auth.guard");
const roles_guard_1 = require("../../auth/roles.guard");
const roles_decorator_1 = require("../auth/roles.decorator");
const client_1 = require("@prisma/client");
let ApplicationsController = class ApplicationsController {
    applicationsService;
    supabaseService;
    constructor(applicationsService, supabaseService) {
        this.applicationsService = applicationsService;
        this.supabaseService = supabaseService;
    }
    async submit(file, dto) {
        let resumeUrl = '';
        if (file) {
            const path = `resumes/${Date.now()}-${file.originalname}`;
            await this.supabaseService.uploadFile('resumes', path, file.buffer, file.mimetype);
            resumeUrl = this.supabaseService.getPublicUrl('resumes', path);
        }
        return this.applicationsService.create(dto, resumeUrl);
    }
    findAll() {
        return this.applicationsService.findAll();
    }
};
exports.ApplicationsController = ApplicationsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('resume')),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, application_dto_1.CreateApplicationDto]),
    __metadata("design:returntype", Promise)
], ApplicationsController.prototype, "submit", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(auth_guard_1.SupabaseAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ApplicationsController.prototype, "findAll", null);
exports.ApplicationsController = ApplicationsController = __decorate([
    (0, common_1.Controller)('api/applications'),
    __metadata("design:paramtypes", [applications_service_1.ApplicationsService,
        supabase_service_1.SupabaseService])
], ApplicationsController);
//# sourceMappingURL=applications.controller.js.map