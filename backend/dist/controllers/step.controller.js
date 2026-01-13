"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stepController = exports.StepController = void 0;
const step_service_1 = require("../services/step.service");
class StepController {
    getStepsByJourneyId(req, res) {
        const { journeyId } = req.params;
        const steps = step_service_1.stepService.getStepsByJourneyId(journeyId);
        res.json(steps);
    }
    createStep(req, res) {
        const { journeyId } = req.params;
        const dto = req.body;
        if (!dto.name || !dto.actor || !dto.system || !dto.input || !dto.output) {
            res.status(400).json({ error: 'Name, actor, system, input, and output are required' });
            return;
        }
        const step = step_service_1.stepService.createStep(journeyId, dto);
        if (!step) {
            res.status(404).json({ error: 'Journey not found' });
            return;
        }
        res.status(201).json(step);
    }
    updateStep(req, res) {
        const { id } = req.params;
        const dto = req.body;
        const step = step_service_1.stepService.updateStep(id, dto);
        if (!step) {
            res.status(404).json({ error: 'Step not found' });
            return;
        }
        res.json(step);
    }
    deleteStep(req, res) {
        const { id } = req.params;
        const deleted = step_service_1.stepService.deleteStep(id);
        if (!deleted) {
            res.status(404).json({ error: 'Step not found' });
            return;
        }
        res.status(204).send();
    }
    reorderStep(req, res) {
        const { id } = req.params;
        const { newOrder } = req.body;
        if (typeof newOrder !== 'number' || newOrder < 1) {
            res.status(400).json({ error: 'Valid newOrder is required' });
            return;
        }
        const steps = step_service_1.stepService.reorderStep(id, newOrder);
        if (steps.length === 0) {
            res.status(404).json({ error: 'Step not found' });
            return;
        }
        res.json(steps);
    }
}
exports.StepController = StepController;
exports.stepController = new StepController();
//# sourceMappingURL=step.controller.js.map