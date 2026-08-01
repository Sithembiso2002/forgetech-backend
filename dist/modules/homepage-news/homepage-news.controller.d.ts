import { HomepageNewsService } from './homepage-news.service';
export declare class HomepageNewsController {
    private readonly service;
    constructor(service: HomepageNewsService);
    findAll(): Promise<{
        id: string;
        title: string;
        slug: string;
        summary: string;
        image: string | null;
        date: string;
        readingTime: string | null;
        published: boolean;
    }[]>;
}
