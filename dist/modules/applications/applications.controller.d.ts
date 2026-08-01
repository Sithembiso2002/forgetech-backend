import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/application.dto';
import { SupabaseService } from '../../supabase/supabase.service';
export declare class ApplicationsController {
    private readonly applicationsService;
    private readonly supabaseService;
    constructor(applicationsService: ApplicationsService, supabaseService: SupabaseService);
    submit(file: Express.Multer.File, dto: CreateApplicationDto): Promise<{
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
