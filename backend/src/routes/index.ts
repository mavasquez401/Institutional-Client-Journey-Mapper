import { Router } from 'express';
import { journeyController } from '../controllers/journey.controller';
import { stepController } from '../controllers/step.controller';
import { artifactController } from '../controllers/artifact.controller';

const router = Router();

// Journey routes
router.get('/journeys', (req, res) => journeyController.getAllJourneys(req, res));
router.post('/journeys', (req, res) => journeyController.createJourney(req, res));
router.get('/journeys/:id', (req, res) => journeyController.getJourneyById(req, res));
router.put('/journeys/:id', (req, res) => journeyController.updateJourney(req, res));
router.delete('/journeys/:id', (req, res) => journeyController.deleteJourney(req, res));

// Step routes
router.get('/journeys/:journeyId/steps', (req, res) => stepController.getStepsByJourneyId(req, res));
router.post('/journeys/:journeyId/steps', (req, res) => stepController.createStep(req, res));
router.put('/steps/:id', (req, res) => stepController.updateStep(req, res));
router.delete('/steps/:id', (req, res) => stepController.deleteStep(req, res));
router.patch('/steps/:id/reorder', (req, res) => stepController.reorderStep(req, res));

// Artifact routes
router.get('/journeys/:journeyId/artifacts', (req, res) => artifactController.generateArtifacts(req, res));

export default router;
