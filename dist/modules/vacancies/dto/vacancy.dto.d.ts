export declare class CreateVacancyDto {
    title: string;
    slug: string;
    department: string;
    location: string;
    type: string;
    description: string;
    requirements: string[];
    active?: boolean;
}
export declare class UpdateVacancyDto extends CreateVacancyDto {
}
