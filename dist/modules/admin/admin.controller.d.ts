import { PrismaService } from '../../prisma/prisma.service';
export declare class AdminController {
    private prisma;
    constructor(prisma: PrismaService);
    getProfile(req: any): Promise<{
        fullName: string;
        role: import("@prisma/client").$Enums.Role | undefined;
        email: any;
        avatarUrl: any;
    }>;
}
