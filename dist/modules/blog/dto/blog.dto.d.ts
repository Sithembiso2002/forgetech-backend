export declare class CreateBlogDto {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage?: string;
    published?: boolean;
}
export declare class UpdateBlogDto extends CreateBlogDto {
}
