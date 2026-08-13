import { PrismaService } from '../prisma/prisma.service';
import { CreateNewsletterDto } from './dto/create-newsletter.dto';
export declare class NewsletterService {
    private prisma;
    constructor(prisma: PrismaService);
    subscribe(dto: CreateNewsletterDto): Promise<{
        message: string;
        subscription: {
            id: string;
            email: string;
            subscribedAt: Date;
        };
    }>;
    private sendNotification;
    findAll(): Promise<{
        id: string;
        email: string;
        subscribedAt: Date;
    }[]>;
}
