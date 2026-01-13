import { v4 as uuidv4 } from 'uuid';
import { store } from '../store/in-memory.store';
import { Journey, CreateJourneyDto, UpdateJourneyDto } from '../models/journey.model';
import { JourneyStatus } from '../models/enums';

export class JourneyService {
  getAllJourneys(): Journey[] {
    return store.getAllJourneys();
  }

  getJourneyById(id: string): Journey | undefined {
    return store.getJourneyById(id);
  }

  createJourney(dto: CreateJourneyDto): Journey {
    const now = new Date().toISOString();
    const journey: Journey = {
      id: uuidv4(),
      name: dto.name,
      domain: dto.domain,
      status: JourneyStatus.Draft,
      description: dto.description,
      createdAt: now,
      updatedAt: now
    };

    return store.createJourney(journey);
  }

  updateJourney(id: string, dto: UpdateJourneyDto): Journey | undefined {
    const journey = store.getJourneyById(id);
    if (!journey) return undefined;

    return store.updateJourney(id, dto);
  }

  deleteJourney(id: string): boolean {
    return store.deleteJourney(id);
  }
}

export const journeyService = new JourneyService();
