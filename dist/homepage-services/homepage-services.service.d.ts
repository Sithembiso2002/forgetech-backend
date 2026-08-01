import { PrismaService } from '../prisma/prisma.service';
export declare class HomepageServicesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        serviceId: string;
        slug: string;
        title: string;
        shortDescription: string;
        description: string;
        features: string[];
        image1: string | null;
        image2: string | null;
        cta: string;
        order: number;
    }[]>;
}
