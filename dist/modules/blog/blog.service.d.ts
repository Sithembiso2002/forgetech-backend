import { PrismaService } from '../../prisma/prisma.service';
export declare class BlogService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        title: string;
        slug: string;
        excerpt: string;
        coverImage: string | null;
        date: string;
        readingTime: string;
        published: boolean;
    }[]>;
    findBySlug(slug: string): Promise<{
        id: string;
        title: string;
        slug: string;
        excerpt: string;
        content: string;
        coverImage: string | null;
        date: string;
        readingTime: string;
        published: boolean;
    } | null>;
    private formatDate;
    private estimateReadingTime;
    findAllAdmin(): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        slug: string;
        excerpt: string;
        coverImage: string | null;
        published: boolean;
        readingTime: string | null;
    }[]>;
}
