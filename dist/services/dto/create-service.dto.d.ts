export declare class CreateServiceDto {
    title: string;
    slug: string;
    icon: string;
    shortDescription: string;
    description: string;
    benefits?: string[];
    technologies?: string[];
    industries?: string[];
    process?: string[];
    order?: number;
    heroImage?: string;
    secondaryImage?: string;
    testimonial?: Record<string, any>;
    subServices?: Record<string, any>[];
}
