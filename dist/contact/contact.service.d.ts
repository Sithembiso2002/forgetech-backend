import { PrismaService } from '../prisma/prisma.service';
import { CreateContactDto } from './dto/create-contact.dto';
export declare class ContactService {
    private prisma;
    constructor(prisma: PrismaService);
    submit(dto: CreateContactDto): Promise<{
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
    findAll(): Promise<{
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
    }[]>;
}
