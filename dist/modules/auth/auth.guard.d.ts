import { CanActivate, ExecutionContext } from '@nestjs/common';
import { SupabaseService } from '../../supabase/supabase.service';
import { PrismaService } from '../../prisma/prisma.service';
export declare class SupabaseAuthGuard implements CanActivate {
    private supabaseService;
    private prisma;
    constructor(supabaseService: SupabaseService, prisma: PrismaService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
