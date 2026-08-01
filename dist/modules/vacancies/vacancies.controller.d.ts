import { VacanciesService } from './vacancies.service';
import { CreateVacancyDto, UpdateVacancyDto } from './dto/vacancy.dto';
export declare class VacanciesController {
    private readonly vacanciesService;
    constructor(vacanciesService: VacanciesService);
    findAll(admin?: string): import("@prisma/client").Prisma.PrismaPromise<{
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
    }[]>;
    findOne(slug: string): import("@prisma/client").Prisma.Prisma__VacancyClient<{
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
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(dto: CreateVacancyDto): import("@prisma/client").Prisma.Prisma__VacancyClient<{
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
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateVacancyDto): import("@prisma/client").Prisma.Prisma__VacancyClient<{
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
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__VacancyClient<{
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
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
