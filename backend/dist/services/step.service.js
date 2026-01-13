"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stepService = exports.StepService = void 0;
const uuid_1 = require("uuid");
const in_memory_store_1 = require("../store/in-memory.store");
class StepService {
    getStepsByJourneyId(journeyId) {
        return in_memory_store_1.store.getStepsByJourneyId(journeyId);
    }
    getStepById(id) {
        return in_memory_store_1.store.getStepById(id);
    }
    createStep(journeyId, dto) {
        const journey = in_memory_store_1.store.getJourneyById(journeyId);
        if (!journey)
            return null;
        const step = {
            id: (0, uuid_1.v4)(),
            journeyId,
            order: in_memory_store_1.store.getNextStepOrder(journeyId),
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
        return in_memory_store_1.store.createStep(step);
    }
    updateStep(id, dto) {
        const step = in_memory_store_1.store.getStepById(id);
        if (!step)
            return undefined;
        // Handle order change separately if provided
        if (dto.order !== undefined && dto.order !== step.order) {
            in_memory_store_1.store.reorderSteps(step.journeyId, id, dto.order);
        }
        const { order, ...otherUpdates } = dto;
        return in_memory_store_1.store.updateStep(id, otherUpdates);
    }
    deleteStep(id) {
        return in_memory_store_1.store.deleteStep(id);
    }
    reorderStep(stepId, newOrder) {
        const step = in_memory_store_1.store.getStepById(stepId);
        if (!step)
            return [];
        return in_memory_store_1.store.reorderSteps(step.journeyId, stepId, newOrder);
    }
}
exports.StepService = StepService;
exports.stepService = new StepService();
//# sourceMappingURL=step.service.js.map