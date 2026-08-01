import { PrismaService } from '../../prisma/prisma.service';
export declare class MediaService {
    private prisma;
    constructor(prisma: PrismaService);
    saveFile(fileName: string, url: string, mimeType: string, size: number, altText?: string): Promise<{
        id: string;
        createdAt: Date;
        fileName: string;
        url: string;
        altText: string | null;
        mimeType: string;
        size: number;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        fileName: string;
        url: string;
        altText: string | null;
        mimeType: string;
        size: number;
    }[]>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__MediaClient<{
        id: string;
        createdAt: Date;
        fileName: string;
        url: string;
        altText: string | null;
        mimeType: string;
        size: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
