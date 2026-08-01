import { NewsService } from './news.service';
export declare class NewsController {
    private readonly newsService;
    constructor(newsService: NewsService);
    findPublished(): Promise<{
        id: string;
        title: string;
        slug: string;
        summary: string;
        image: string | null;
        date: string;
        readingTime: string;
        published: boolean;
    }[]>;
    findOne(slug: string): Promise<{
        id: string;
        title: string;
        slug: string;
        summary: string;
        content: string;
        image: string | null;
        date: string;
        readingTime: string;
        published: boolean;
    } | null>;
}
