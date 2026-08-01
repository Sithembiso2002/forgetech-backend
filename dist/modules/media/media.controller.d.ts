import { MediaService } from './media.service';
import { SupabaseService } from '../../supabase/supabase.service';
export declare class MediaController {
    private readonly mediaService;
    private readonly supabaseService;
    constructor(mediaService: MediaService, supabaseService: SupabaseService);
    uploadFile(file: Express.Multer.File, altText?: string): Promise<{
        id: string;
        createdAt: Date;
        fileName: string;
        url: string;
        altText: string | null;
        mimeType: string;
        size: number;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        fileName: string;
        url: string;
        altText: string | null;
        mimeType: string;
        size: number;
    }[]>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__MediaClient<{
        id: string;
        createdAt: Date;
        fileName: string;
        url: string;
        altText: string | null;
        mimeType: string;
        size: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
