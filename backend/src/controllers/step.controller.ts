import { Request, Response } from 'express';
import { stepService } from '../services/step.service';
import { CreateStepDto, UpdateStepDto } from '../models/step.model';

export class StepController {
  getStepsByJourneyId(req: Request, res: Response): void {
    const { journeyId } = req.params;
    const steps = stepService.getStepsByJourneyId(journeyId);
    res.json(steps);
  }

  createStep(req: Request, res: Response): void {
    const { journeyId } = req.params;
    const dto: CreateStepDto = req.body;

    if (!dto.name || !dto.actor || !dto.system || !dto.input || !dto.output) {
      res.status(400).json({ error: 'Name, actor, system, input, and output are required' });
      return;
    }

    const step = stepService.createStep(journeyId, dto);

    if (!step) {
      res.status(404).json({ error: 'Journey not found' });
      return;
    }

    res.status(201).json(step);
  }

  updateStep(req: Request, res: Response): void {
    const { id } = req.params;
    const dto: UpdateStepDto = req.body;

    const step = stepService.updateStep(id, dto);

    if (!step) {
      res.status(404).json({ error: 'Step not found' });
      return;
    }

    res.json(step);
  }

  deleteStep(req: Request, res: Response): void {
    const { id } = req.params;
    const deleted = stepService.deleteStep(id);

    if (!deleted) {
      res.status(404).json({ error: 'Step not found' });
      return;
    }

    res.status(204).send();
  }

  reorderStep(req: Request, res: Response): void {
    const { id } = req.params;
    const { newOrder } = req.body;

    if (typeof newOrder !== 'number' || newOrder < 1) {
      res.status(400).json({ error: 'Valid newOrder is required' });
      return;
    }

    const steps = stepService.reorderStep(id, newOrder);

    if (steps.length === 0) {
      res.status(404).json({ error: 'Step not found' });
      return;
    }

    res.json(steps);
  }
}

export const stepController = new StepController();
