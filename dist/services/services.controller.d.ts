import { ServicesService } from './services.service';
export declare class ServicesController {
    private readonly servicesService;
    constructor(servicesService: ServicesService);
    findAll(): Promise<{
        id: string;
        title: string;
        slug: string;
        icon: string;
        shortDescription: string;
        description: string;
        benefits: string[];
        technologies: string[];
        industries: string[];
        process: string[];
        image: string | null;
        subServices: {
            id: string;
            name: string;
            description: string;
            benefit: string;
            image: string | null;
        }[];
        testimonial: import("@prisma/client/runtime/library").JsonValue;
        order: number;
    }[]>;
    findOne(slug: string): Promise<{
        id: string;
        title: string;
        slug: string;
        icon: string;
        shortDescription: string;
        description: string;
        benefits: string[];
        technologies: string[];
        industries: string[];
        process: string[];
        heroImage: string | null;
        secondaryImage: string | null;
        image: string | null;
        subServices: {
            id: string;
            name: string;
            description: string;
            benefit: string;
            image: string | null;
        }[];
        caseStudies: {
            id: string;
            title: string;
            slug: string;
            industry: string;
            shortDescription: string;
            mainImage: string | null;
            technologies: string[];
            results: string;
        }[];
        testimonial: import("@prisma/client/runtime/library").JsonValue;
        order: number;
    } | null>;
}
