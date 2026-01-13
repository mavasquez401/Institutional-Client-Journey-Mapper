import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Step, CreateStepDto, UpdateStepDto } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StepService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getStepsByJourneyId(journeyId: string): Observable<Step[]> {
    return this.http.get<Step[]>(`${this.apiUrl}/journeys/${journeyId}/steps`);
  }

  createStep(journeyId: string, dto: CreateStepDto): Observable<Step> {
    return this.http.post<Step>(`${this.apiUrl}/journeys/${journeyId}/steps`, dto);
  }

  updateStep(id: string, dto: UpdateStepDto): Observable<Step> {
    return this.http.put<Step>(`${this.apiUrl}/steps/${id}`, dto);
  }

  deleteStep(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/steps/${id}`);
  }

  reorderStep(id: string, newOrder: number): Observable<Step[]> {
    return this.http.patch<Step[]>(`${this.apiUrl}/steps/${id}/reorder`, { newOrder });
  }
}
