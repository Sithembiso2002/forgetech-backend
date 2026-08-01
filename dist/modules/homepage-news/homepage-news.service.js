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
exports.HomepageNewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let HomepageNewsService = class HomepageNewsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        const items = await this.prisma.homepageNewsItem.findMany({
            orderBy: { order: 'asc' },
            include: {
                newsItem: {
                    select: {
                        id: true,
                        title: true,
                        slug: true,
                        summary: true,
                        image: true,
                        createdAt: true,
                        readingTime: true,
                        published: true,
                    },
                },
            },
        });
        return items
            .filter((item) => item.newsItem.published)
            .map((item) => ({
            id: item.newsItem.id,
            title: item.newsItem.title,
            slug: item.newsItem.slug,
            summary: item.customSummary || item.newsItem.summary,
            image: item.customImage || item.newsItem.image,
            date: this.formatDate(item.newsItem.createdAt),
            readingTime: item.newsItem.readingTime,
            published: true,
        }));
    }
    formatDate(date) {
        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    }
};
exports.HomepageNewsService = HomepageNewsService;
exports.HomepageNewsService = HomepageNewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HomepageNewsService);
//# sourceMappingURL=homepage-news.service.js.map