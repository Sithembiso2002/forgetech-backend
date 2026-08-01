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
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SearchService = class SearchService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async search(query) {
        const q = query.trim();
        if (!q)
            return [];
        const [services, blogs, news, projects] = await Promise.all([
            this.prisma.service.findMany({
                where: {
                    OR: [
                        { title: { contains: q, mode: 'insensitive' } },
                        { description: { contains: q, mode: 'insensitive' } },
                    ],
                },
                select: { id: true, title: true, description: true, slug: true },
                take: 5,
            }),
            this.prisma.blogPost.findMany({
                where: {
                    OR: [
                        { title: { contains: q, mode: 'insensitive' } },
                        { excerpt: { contains: q, mode: 'insensitive' } },
                    ],
                },
                select: { id: true, title: true, excerpt: true, slug: true },
                take: 5,
            }),
            this.prisma.newsItem.findMany({
                where: {
                    OR: [
                        { title: { contains: q, mode: 'insensitive' } },
                        { summary: { contains: q, mode: 'insensitive' } },
                    ],
                },
                select: { id: true, title: true, summary: true, slug: true },
                take: 5,
            }),
            this.prisma.project.findMany({
                where: {
                    OR: [
                        { title: { contains: q, mode: 'insensitive' } },
                        { overview: { contains: q, mode: 'insensitive' } },
                    ],
                },
                select: { id: true, title: true, overview: true, slug: true },
                take: 5,
            }),
        ]);
        const results = [
            ...services.map((s) => ({
                id: s.id,
                title: s.title,
                description: s.description,
                href: `/services/${s.slug}`,
                type: 'service',
            })),
            ...blogs.map((b) => ({
                id: b.id,
                title: b.title,
                description: b.excerpt,
                href: `/resources/blog/${b.slug}`,
                type: 'blog',
            })),
            ...news.map((n) => ({
                id: n.id,
                title: n.title,
                description: n.summary,
                href: `/resources/news/${n.slug}`,
                type: 'news',
            })),
            ...projects.map((p) => ({
                id: p.id,
                title: p.title,
                description: p.overview,
                href: `/case-studies/${p.slug}`,
                type: 'project',
            })),
        ];
        return results.slice(0, 10);
    }
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SearchService);
//# sourceMappingURL=search.service.js.map