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
exports.NewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let NewsService = class NewsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findPublished() {
        const items = await this.prisma.newsItem.findMany({
            where: { published: true },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                title: true,
                slug: true,
                summary: true,
                image: true,
                createdAt: true,
                readingTime: true,
            },
            take: 20,
        });
        return items.map((item) => ({
            id: item.id,
            title: item.title,
            slug: item.slug,
            summary: item.summary,
            image: item.image,
            date: this.formatDate(item.createdAt),
            readingTime: item.readingTime || this.estimateReadingTime(item.summary),
            published: true,
        }));
    }
    async findBySlug(slug) {
        const item = await this.prisma.newsItem.findUnique({
            where: { slug },
            select: {
                id: true,
                title: true,
                slug: true,
                summary: true,
                content: true,
                image: true,
                createdAt: true,
                readingTime: true,
                published: true,
            },
        });
        if (!item)
            return null;
        return {
            id: item.id,
            title: item.title,
            slug: item.slug,
            summary: item.summary,
            content: item.content,
            image: item.image,
            date: this.formatDate(item.createdAt),
            readingTime: item.readingTime || this.estimateReadingTime(item.summary),
            published: item.published,
        };
    }
    formatDate(date) {
        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    }
    estimateReadingTime(text) {
        const wordsPerMinute = 200;
        const words = text.split(/\s+/).length;
        const minutes = Math.ceil(words / wordsPerMinute);
        return `${minutes} min read`;
    }
};
exports.NewsService = NewsService;
exports.NewsService = NewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NewsService);
//# sourceMappingURL=news.service.js.map