import { HomepageServicesService } from './homepage-services.service';
export declare class HomepageServicesController {
    private readonly service;
    constructor(service: HomepageServicesService);
    findAll(): Promise<{
        id: string;
        serviceId: string;
        slug: string;
        title: string;
        shortDescription: string;
        description: string;
        features: string[];
        image1: string | null;
        image2: string | null;
        cta: string;
        order: number;
    }[]>;
}
