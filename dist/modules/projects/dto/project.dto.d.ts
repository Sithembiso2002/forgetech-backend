export declare class CreateProjectDto {
    title: string;
    slug: string;
    client?: string;
    industry: string;
    overview: string;
    objectives: string[];
    features: string[];
    technologies: string[];
    results: string;
    featured?: boolean;
    mainImage?: string;
    screenshots: string[];
}
export declare class UpdateProjectDto extends CreateProjectDto {
}
