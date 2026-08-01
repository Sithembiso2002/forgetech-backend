import { ContactService } from './contact.service';
import { CreateContactDto } from './dto/create-contact.dto';
export declare class ContactController {
    private readonly contactService;
    constructor(contactService: ContactService);
    submit(createContactDto: CreateContactDto): Promise<{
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
