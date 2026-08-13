"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_module_1 = require("./prisma/prisma.module");
const supabase_module_1 = require("./supabase/supabase.module");
const auth_module_1 = require("./modules/auth/auth.module");
const services_module_1 = require("./services/services.module");
const projects_module_1 = require("./modules/projects/projects.module");
const blog_module_1 = require("./modules/blog/blog.module");
const vacancies_module_1 = require("./modules/vacancies/vacancies.module");
const applications_module_1 = require("./modules/applications/applications.module");
const team_module_1 = require("./modules/team/team.module");
const testimonials_module_1 = require("./modules/testimonials/testimonials.module");
const media_module_1 = require("./modules/media/media.module");
const sub_services_module_1 = require("./modules/sub-services/sub-services.module");
const contact_module_1 = require("./contact/contact.module");
const hero_contact_module_1 = require("./heroContact/hero-contact.module");
const newsletter_module_1 = require("./newsletter/newsletter.module");
const search_module_1 = require("./search/search.module");
const homepage_services_module_1 = require("./homepage-services/homepage-services.module");
const teammessage_module_1 = require("./teammessage/teammessage.module");
const news_module_1 = require("./modules/news/news.module");
const homepage_news_module_1 = require("./modules/homepage-news/homepage-news.module");
const admin_controller_1 = require("./modules/admin/admin.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            prisma_module_1.PrismaModule,
            supabase_module_1.SupabaseModule,
            auth_module_1.AuthModule,
            services_module_1.ServicesModule,
            projects_module_1.ProjectsModule,
            blog_module_1.BlogModule,
            news_module_1.NewsModule,
            vacancies_module_1.VacanciesModule,
            applications_module_1.ApplicationsModule,
            team_module_1.TeamModule,
            testimonials_module_1.TestimonialsModule,
            media_module_1.MediaModule,
            sub_services_module_1.SubServicesModule,
            contact_module_1.ContactModule,
            hero_contact_module_1.HeroContactModule,
            newsletter_module_1.NewsletterModule,
            search_module_1.SearchModule,
            homepage_services_module_1.HomepageServicesModule,
            teammessage_module_1.TeammessageModule,
            homepage_news_module_1.HomepageNewsModule,
        ],
        controllers: [
            admin_controller_1.AdminController,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map