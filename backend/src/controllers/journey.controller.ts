import { Request, Response } from 'express';
import { journeyService } from '../services/journey.service';
import { stepService } from '../services/step.service';
import { CreateJourneyDto, UpdateJourneyDto } from '../models/journey.model';

export class JourneyController {
  getAllJourneys(req: Request, res: Response): void {
    const journeys = journeyService.getAllJourneys();
    res.json(journeys);
  }

  getJourneyById(req: Request, res: Response): void {
    const { id } = req.params;
    const journey = journeyService.getJourneyById(id);

    if (!journey) {
      res.status(404).json({ error: 'Journey not found' });
      return;
    }

    const steps = stepService.getStepsByJourneyId(id);
    res.json({ ...journey, steps });
  }

  createJourney(req: Request, res: Response): void {
    const dto: CreateJourneyDto = req.body;

    if (!dto.name || !dto.domain || !dto.description) {
      res.status(400).json({ error: 'Name, domain, and description are required' });
      return;
    }

    const journey = journeyService.createJourney(dto);
    res.status(201).json(journey);
  }

  updateJourney(req: Request, res: Response): void {
    const { id } = req.params;
    const dto: UpdateJourneyDto = req.body;

    const journey = journeyService.updateJourney(id, dto);

    if (!journey) {
      res.status(404).json({ error: 'Journey not found' });
      return;
    }

    res.json(journey);
  }

  deleteJourney(req: Request, res: Response): void {
    const { id } = req.params;
    const deleted = journeyService.deleteJourney(id);

    if (!deleted) {
      res.status(404).json({ error: 'Journey not found' });
      return;
    }

    res.status(204).send();
  }
}

export const journeyController = new JourneyController();
