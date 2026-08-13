import { PrismaService } from '../../prisma/prisma.service';
import { CreateSubServiceDto, UpdateSubServiceDto } from './dto/sub-service.dto';
export declare class SubServicesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        description: string;
        order: number;
        updatedAt: Date;
        serviceId: string;
        benefit: string;
        image: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        description: string;
        order: number;
        updatedAt: Date;
        serviceId: string;
        benefit: string;
        image: string | null;
    } | null>;
    create(dto: CreateSubServiceDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        description: string;
        order: number;
        updatedAt: Date;
        serviceId: string;
        benefit: string;
        image: string | null;
    }>;
    update(id: string, dto: UpdateSubServiceDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        description: string;
        order: number;
        updatedAt: Date;
        serviceId: string;
        benefit: string;
        image: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        description: string;
        order: number;
        updatedAt: Date;
        serviceId: string;
        benefit: string;
        image: string | null;
    }>;
}
