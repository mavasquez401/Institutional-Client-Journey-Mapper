import { Domain, JourneyStatus } from './enums';
export interface Journey {
    id: string;
    name: string;
    domain: Domain;
    status: JourneyStatus;
    description: string;
    createdAt: string;
    updatedAt: string;
}
export interface CreateJourneyDto {
    name: string;
    domain: Domain;
    description: string;
}
export interface UpdateJourneyDto {
    name?: string;
    domain?: Domain;
    status?: JourneyStatus;
    description?: string;
}
//# sourceMappingURL=journey.model.d.ts.map