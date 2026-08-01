export declare class CreateTeamDto {
    name: string;
    role: string;
    bio: string;
    photoUrl?: string;
    order?: number;
}
export declare class UpdateTeamDto extends CreateTeamDto {
}
