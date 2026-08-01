import { PrismaService } from '../prisma/prisma.service';
export declare class TeammessageService {
    private prisma;
    constructor(prisma: PrismaService);
    findOne(): Promise<{
        id: string;
        role: string;
        createdAt: Date;
        name: string;
        order: number;
        bio: string;
        photoUrl: string | null;
    }>;
}
