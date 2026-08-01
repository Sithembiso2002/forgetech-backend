import { PrismaService } from '../prisma/prisma.service';
import { SearchResultDto } from './dto/search-result.dto';
export declare class SearchService {
    private prisma;
    constructor(prisma: PrismaService);
    search(query: string): Promise<SearchResultDto[]>;
}
