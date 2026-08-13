import { SubServicesService } from './sub-services.service';
export declare class AdminSubServicesController {
    private readonly subServicesService;
    constructor(subServicesService: SubServicesService);
    findAll(req: any): Promise<{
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
}
