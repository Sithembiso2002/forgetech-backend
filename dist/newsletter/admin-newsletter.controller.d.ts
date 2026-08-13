import { NewsletterService } from './newsletter.service';
export declare class AdminNewsletterController {
    private readonly newsletterService;
    constructor(newsletterService: NewsletterService);
    findAll(req: any): Promise<{
        id: string;
        email: string;
        subscribedAt: Date;
    }[]>;
}
