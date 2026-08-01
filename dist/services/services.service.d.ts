import { PrismaService } from '../prisma/prisma.service';
export declare class ServicesService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findBySlug(slug: string): Promise<{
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
