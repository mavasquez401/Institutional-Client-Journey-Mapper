import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ArtifactOutput } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArtifactService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  generateArtifacts(journeyId: string, state: 'current' | 'future' = 'current'): Observable<ArtifactOutput> {
    return this.http.get<ArtifactOutput>(
      `${this.apiUrl}/journeys/${journeyId}/artifacts?state=${state}`
    );
  }

  exportToJson(artifacts: ArtifactOutput): void {
    const blob = new Blob([JSON.stringify(artifacts, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${artifacts.journeyName.replace(/\s+/g, '_')}_artifacts.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  copyToClipboard(text: string): Promise<void> {
    return navigator.clipboard.writeText(text);
  }
}
