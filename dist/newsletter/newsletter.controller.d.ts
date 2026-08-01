import { NewsletterService } from './newsletter.service';
import { CreateNewsletterDto } from './dto/create-newsletter.dto';
export declare class NewsletterController {
    private readonly newsletterService;
    constructor(newsletterService: NewsletterService);
    subscribe(dto: CreateNewsletterDto): Promise<{
        message: string;
        subscription: {
            id: string;
            email: string;
            subscribedAt: Date;
        };
    }>;
}
