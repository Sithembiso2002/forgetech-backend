import { PrismaService } from '../../prisma/prisma.service';
import { CreateApplicationDto } from './dto/application.dto';
export declare class ApplicationsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateApplicationDto, resumeUrl: string): Promise<{
        id: string;
        fullName: string;
        createdAt: Date;
        vacancyId: string;
        email: string;
        phone: string | null;
        coverLetter: string | null;
        resumeUrl: string;
        status: string;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        vacancy: {
            id: string;
            createdAt: Date;
            title: string;
            slug: string;
            description: string;
            department: string;
            location: string;
            type: string;
            requirements: string[];
            active: boolean;
        };
    } & {
        id: string;
        fullName: string;
        createdAt: Date;
        vacancyId: string;
        email: string;
        phone: string | null;
        coverLetter: string | null;
        resumeUrl: string;
        status: string;
    })[]>;
}
