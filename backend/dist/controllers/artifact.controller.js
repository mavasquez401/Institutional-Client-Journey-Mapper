"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.artifactController = exports.ArtifactController = void 0;
const artifact_service_1 = require("../services/artifact.service");
class ArtifactController {
    generateArtifacts(req, res) {
        const { journeyId } = req.params;
        const state = req.query.state || 'current';
        if (state !== 'current' && state !== 'future') {
            res.status(400).json({ error: 'State must be "current" or "future"' });
            return;
        }
        const artifacts = artifact_service_1.artifactService.generateArtifacts(journeyId, state);
        if (!artifacts) {
            res.status(404).json({ error: 'Journey not found or has no steps' });
            return;
        }
        res.json(artifacts);
    }
}
exports.ArtifactController = ArtifactController;
exports.artifactController = new ArtifactController();
//# sourceMappingURL=artifact.controller.js.map