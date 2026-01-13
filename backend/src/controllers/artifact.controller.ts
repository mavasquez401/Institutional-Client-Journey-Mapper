import { Request, Response } from 'express';
import { artifactService } from '../services/artifact.service';

export class ArtifactController {
  generateArtifacts(req: Request, res: Response): void {
    const { journeyId } = req.params;
    const state = (req.query.state as 'current' | 'future') || 'current';

    if (state !== 'current' && state !== 'future') {
      res.status(400).json({ error: 'State must be "current" or "future"' });
      return;
    }

    const artifacts = artifactService.generateArtifacts(journeyId, state);

    if (!artifacts) {
      res.status(404).json({ error: 'Journey not found or has no steps' });
      return;
    }

    res.json(artifacts);
  }
}

export const artifactController = new ArtifactController();
