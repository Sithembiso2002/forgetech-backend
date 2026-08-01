import { SearchService } from './search.service';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    search(q: string): Promise<import("./dto/search-result.dto").SearchResultDto[]>;
}
