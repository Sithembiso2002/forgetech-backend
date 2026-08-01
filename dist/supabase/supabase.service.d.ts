import { SupabaseClient } from '@supabase/supabase-js';
import { ConfigService } from '@nestjs/config';
export declare class SupabaseService {
    private config;
    private supabase;
    constructor(config: ConfigService);
    getClient(): SupabaseClient;
    verifyToken(token: string): Promise<import("@supabase/supabase-js").AuthUser>;
    uploadFile(bucket: string, path: string, fileBuffer: Buffer, mimeType: string): Promise<{
        path: string;
    }>;
    getPublicUrl(bucket: string, path: string): string;
}
