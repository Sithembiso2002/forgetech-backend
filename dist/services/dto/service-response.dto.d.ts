export declare class SubServiceDto {
    id: string;
    name: string;
    description: string;
    benefit: string;
    image: string | null;
}
export declare class CaseStudyDto {
    id: string;
    title: string;
    slug: string;
    industry: string;
    shortDescription: string;
    mainImage: string | null;
    technologies: string[];
    results: string;
}
export declare class ServiceResponseDto {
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
    subServices: SubServiceDto[];
    caseStudies: CaseStudyDto[];
    testimonial: any;
    order: number;
}
