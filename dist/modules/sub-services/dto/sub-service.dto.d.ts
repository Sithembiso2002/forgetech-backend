export declare class CreateSubServiceDto {
    serviceId: string;
    name: string;
    description: string;
    benefit: string;
    image?: string;
    order?: number;
}
export declare class UpdateSubServiceDto extends CreateSubServiceDto {
}
