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
exports.AdminNewsletterController = void 0;
const common_1 = require("@nestjs/common");
const auth_guard_1 = require("../auth/auth.guard");
const newsletter_service_1 = require("./newsletter.service");
let AdminNewsletterController = class AdminNewsletterController {
    newsletterService;
    constructor(newsletterService) {
        this.newsletterService = newsletterService;
    }
    async findAll(req) {
        if (req.user?.role !== 'ADMIN') {
            throw new common_1.UnauthorizedException('Admin access required');
        }
        return this.newsletterService.findAll();
    }
};
exports.AdminNewsletterController = AdminNewsletterController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(auth_guard_1.SupabaseAuthGuard),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminNewsletterController.prototype, "findAll", null);
exports.AdminNewsletterController = AdminNewsletterController = __decorate([
    (0, common_1.Controller)('api/newsletter-subscriptions'),
    __metadata("design:paramtypes", [newsletter_service_1.NewsletterService])
], AdminNewsletterController);
//# sourceMappingURL=admin-newsletter.controller.js.map