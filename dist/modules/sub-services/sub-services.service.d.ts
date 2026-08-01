import { CreateSubServiceDto } from './dto/sub-service.dto';
import { UpdateSubServiceDto } from './dto/sub-service.dto';
export declare class SubServicesService {
    findAll(): void;
    findOne(id: string): void;
    create(dto: CreateSubServiceDto): void;
    update(id: string, dto: UpdateSubServiceDto): void;
    remove(id: string): void;
}
