import { v4 as uuidv4 } from 'uuid';
import { store } from '../store/in-memory.store';
import { Step, CreateStepDto, UpdateStepDto } from '../models/step.model';

export class StepService {
  getStepsByJourneyId(journeyId: string): Step[] {
    return store.getStepsByJourneyId(journeyId);
  }

  getStepById(id: string): Step | undefined {
    return store.getStepById(id);
  }

  createStep(journeyId: string, dto: CreateStepDto): Step | null {
    const journey = store.getJourneyById(journeyId);
    if (!journey) return null;

    const step: Step = {
      id: uuidv4(),
      journeyId,
      order: store.getNextStepOrder(journeyId),
      name: dto.name,
      actor: dto.actor,
      system: dto.system,
      input: dto.input,
      output: dto.output,
      handoffTo: dto.handoffTo || null,
      slaMinutes: dto.slaMinutes || null,
      riskFlags: dto.riskFlags || [],
      painPoint: dto.painPoint || null,
      rootCauseCategory: dto.rootCauseCategory || null
    };

    return store.createStep(step);
  }

  updateStep(id: string, dto: UpdateStepDto): Step | undefined {
    const step = store.getStepById(id);
    if (!step) return undefined;

    // Handle order change separately if provided
    if (dto.order !== undefined && dto.order !== step.order) {
      store.reorderSteps(step.journeyId, id, dto.order);
    }

    const { order, ...otherUpdates } = dto;
    return store.updateStep(id, otherUpdates);
  }

  deleteStep(id: string): boolean {
    return store.deleteStep(id);
  }

  reorderStep(stepId: string, newOrder: number): Step[] {
    const step = store.getStepById(stepId);
    if (!step) return [];

    return store.reorderSteps(step.journeyId, stepId, newOrder);
  }
}

export const stepService = new StepService();
