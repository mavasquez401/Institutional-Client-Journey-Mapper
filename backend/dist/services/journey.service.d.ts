import { Journey, CreateJourneyDto, UpdateJourneyDto } from '../models/journey.model';
export declare class JourneyService {
    getAllJourneys(): Journey[];
    getJourneyById(id: string): Journey | undefined;
    createJourney(dto: CreateJourneyDto): Journey;
    updateJourney(id: string, dto: UpdateJourneyDto): Journey | undefined;
    deleteJourney(id: string): boolean;
}
export declare const journeyService: JourneyService;
//# sourceMappingURL=journey.service.d.ts.map