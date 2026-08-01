import { PrismaService } from '../prisma/prisma.service';
import { CreateHeroContactDto } from './dto/create-hero-contact.dto';
export declare class HeroContactService {
    private prisma;
    constructor(prisma: PrismaService);
    submit(dto: CreateHeroContactDto): Promise<{
        service: string | null;
        id: string;
        createdAt: Date;
        name: string;
        email: string;
        phone: string | null;
        enquiryType: string;
        message: string;
        budget: string | null;
        attachmentBase64: string | null;
    }>;
    private sendEmail;
}
