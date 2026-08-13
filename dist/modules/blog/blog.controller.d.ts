import { BlogService } from './blog.service';
export declare class BlogController {
    private readonly blogService;
    constructor(blogService: BlogService);
    findAll(): Promise<{
        id: string;
        title: string;
        slug: string;
        excerpt: string;
        coverImage: string | null;
        date: string;
        readingTime: string;
        published: boolean;
    }[]>;
    findOne(slug: string): Promise<{
        id: string;
        title: string;
        slug: string;
        excerpt: string;
        content: string;
        coverImage: string | null;
        date: string;
        readingTime: string;
        published: boolean;
    } | null>;
    findAllAdmin(): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        slug: string;
        excerpt: string;
        coverImage: string | null;
        published: boolean;
        readingTime: string | null;
    }[]>;
}
