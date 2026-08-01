import { TeamService } from './team.service';
import { CreateTeamDto, UpdateTeamDto } from './dto/team.dto';
export declare class TeamController {
    private readonly teamService;
    constructor(teamService: TeamService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        role: string;
        createdAt: Date;
        name: string;
        order: number;
        bio: string;
        photoUrl: string | null;
    }[]>;
    create(dto: CreateTeamDto): import("@prisma/client").Prisma.Prisma__TeamMemberClient<{
        id: string;
        role: string;
        createdAt: Date;
        name: string;
        order: number;
        bio: string;
        photoUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateTeamDto): import("@prisma/client").Prisma.Prisma__TeamMemberClient<{
        id: string;
        role: string;
        createdAt: Date;
        name: string;
        order: number;
        bio: string;
        photoUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__TeamMemberClient<{
        id: string;
        role: string;
        createdAt: Date;
        name: string;
        order: number;
        bio: string;
        photoUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
