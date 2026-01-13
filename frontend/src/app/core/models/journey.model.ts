import { Domain, JourneyStatus } from './enums';
import { Step } from './step.model';

export interface Journey {
  id: string;
  name: string;
  domain: Domain;
  status: JourneyStatus;
  description: string;
  createdAt: string;
  updatedAt: string;
  steps?: Step[];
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
