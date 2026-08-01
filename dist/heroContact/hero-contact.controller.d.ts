import { HeroContactService } from './hero-contact.service';
import { CreateHeroContactDto } from './dto/create-hero-contact.dto';
export declare class HeroContactController {
    private readonly heroContactService;
    constructor(heroContactService: HeroContactService);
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
}
