export declare class CreateTestimonialDto {
    clientName: string;
    company?: string;
    content: string;
    avatarUrl?: string;
    featured?: boolean;
}
export declare class UpdateTestimonialDto extends CreateTestimonialDto {
}
