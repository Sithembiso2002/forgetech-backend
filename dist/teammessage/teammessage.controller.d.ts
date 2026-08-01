import { TeammessageService } from './teammessage.service';
export declare class TeammessageController {
    private readonly teammessageService;
    constructor(teammessageService: TeammessageService);
    findOne(): Promise<{
        id: string;
        role: string;
        createdAt: Date;
        name: string;
        order: number;
        bio: string;
        photoUrl: string | null;
    }>;
}
