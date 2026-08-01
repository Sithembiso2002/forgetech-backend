import { TestimonialsService } from './testimonials.service';
import { CreateTestimonialDto, UpdateTestimonialDto } from './dto/testimonial.dto';
export declare class TestimonialsController {
    private readonly testimonialsService;
    constructor(testimonialsService: TestimonialsService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        featured: boolean;
        content: string;
        clientName: string;
        company: string | null;
        avatarUrl: string | null;
    }[]>;
    create(dto: CreateTestimonialDto): import("@prisma/client").Prisma.Prisma__TestimonialClient<{
        id: string;
        createdAt: Date;
        featured: boolean;
        content: string;
        clientName: string;
        company: string | null;
        avatarUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateTestimonialDto): import("@prisma/client").Prisma.Prisma__TestimonialClient<{
        id: string;
        createdAt: Date;
        featured: boolean;
        content: string;
        clientName: string;
        company: string | null;
        avatarUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__TestimonialClient<{
        id: string;
        createdAt: Date;
        featured: boolean;
        content: string;
        clientName: string;
        company: string | null;
        avatarUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
