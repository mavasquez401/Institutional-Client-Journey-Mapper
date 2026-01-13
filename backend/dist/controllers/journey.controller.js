"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.journeyController = exports.JourneyController = void 0;
const journey_service_1 = require("../services/journey.service");
const step_service_1 = require("../services/step.service");
class JourneyController {
    getAllJourneys(req, res) {
        const journeys = journey_service_1.journeyService.getAllJourneys();
        res.json(journeys);
    }
    getJourneyById(req, res) {
        const { id } = req.params;
        const journey = journey_service_1.journeyService.getJourneyById(id);
        if (!journey) {
            res.status(404).json({ error: 'Journey not found' });
            return;
        }
        const steps = step_service_1.stepService.getStepsByJourneyId(id);
        res.json({ ...journey, steps });
    }
    createJourney(req, res) {
        const dto = req.body;
        if (!dto.name || !dto.domain || !dto.description) {
            res.status(400).json({ error: 'Name, domain, and description are required' });
            return;
        }
        const journey = journey_service_1.journeyService.createJourney(dto);
        res.status(201).json(journey);
    }
    updateJourney(req, res) {
        const { id } = req.params;
        const dto = req.body;
        const journey = journey_service_1.journeyService.updateJourney(id, dto);
        if (!journey) {
            res.status(404).json({ error: 'Journey not found' });
            return;
        }
        res.json(journey);
    }
    deleteJourney(req, res) {
        const { id } = req.params;
        const deleted = journey_service_1.journeyService.deleteJourney(id);
        if (!deleted) {
            res.status(404).json({ error: 'Journey not found' });
            return;
        }
        res.status(204).send();
    }
}
exports.JourneyController = JourneyController;
exports.journeyController = new JourneyController();
//# sourceMappingURL=journey.controller.js.map