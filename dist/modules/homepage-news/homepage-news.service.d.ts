import { PrismaService } from '../../prisma/prisma.service';
export declare class HomepageNewsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        title: string;
        slug: string;
        summary: string;
        image: string | null;
        date: string;
        readingTime: string | null;
        published: boolean;
    }[]>;
    private formatDate;
}
