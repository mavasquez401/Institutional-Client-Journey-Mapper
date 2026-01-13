"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const journey_controller_1 = require("../controllers/journey.controller");
const step_controller_1 = require("../controllers/step.controller");
const artifact_controller_1 = require("../controllers/artifact.controller");
const router = (0, express_1.Router)();
// Journey routes
router.get('/journeys', (req, res) => journey_controller_1.journeyController.getAllJourneys(req, res));
router.post('/journeys', (req, res) => journey_controller_1.journeyController.createJourney(req, res));
router.get('/journeys/:id', (req, res) => journey_controller_1.journeyController.getJourneyById(req, res));
router.put('/journeys/:id', (req, res) => journey_controller_1.journeyController.updateJourney(req, res));
router.delete('/journeys/:id', (req, res) => journey_controller_1.journeyController.deleteJourney(req, res));
// Step routes
router.get('/journeys/:journeyId/steps', (req, res) => step_controller_1.stepController.getStepsByJourneyId(req, res));
router.post('/journeys/:journeyId/steps', (req, res) => step_controller_1.stepController.createStep(req, res));
router.put('/steps/:id', (req, res) => step_controller_1.stepController.updateStep(req, res));
router.delete('/steps/:id', (req, res) => step_controller_1.stepController.deleteStep(req, res));
router.patch('/steps/:id/reorder', (req, res) => step_controller_1.stepController.reorderStep(req, res));
// Artifact routes
router.get('/journeys/:journeyId/artifacts', (req, res) => artifact_controller_1.artifactController.generateArtifacts(req, res));
exports.default = router;
//# sourceMappingURL=index.js.map