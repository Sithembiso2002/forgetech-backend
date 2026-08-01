import { PrismaService } from '../../prisma/prisma.service';
export declare class NewsService {
    private prisma;
    constructor(prisma: PrismaService);
    findPublished(): Promise<{
        id: string;
        title: string;
        slug: string;
        summary: string;
        image: string | null;
        date: string;
        readingTime: string;
        published: boolean;
    }[]>;
    findBySlug(slug: string): Promise<{
        id: string;
        title: string;
        slug: string;
        summary: string;
        content: string;
        image: string | null;
        date: string;
        readingTime: string;
        published: boolean;
    } | null>;
    private formatDate;
    private estimateReadingTime;
}
