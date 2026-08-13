import { ContactService } from './contact.service';
export declare class AdminContactController {
    private readonly contactService;
    constructor(contactService: ContactService);
    findAll(req: any): Promise<{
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
