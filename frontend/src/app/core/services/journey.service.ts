import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Journey, CreateJourneyDto, UpdateJourneyDto } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class JourneyService {
  private apiUrl = `${environment.apiUrl}/journeys`;

  constructor(private http: HttpClient) {}

  getAllJourneys(): Observable<Journey[]> {
    return this.http.get<Journey[]>(this.apiUrl);
  }

  getJourneyById(id: string): Observable<Journey> {
    return this.http.get<Journey>(`${this.apiUrl}/${id}`);
  }

  createJourney(dto: CreateJourneyDto): Observable<Journey> {
    return this.http.post<Journey>(this.apiUrl, dto);
  }

  updateJourney(id: string, dto: UpdateJourneyDto): Observable<Journey> {
    return this.http.put<Journey>(`${this.apiUrl}/${id}`, dto);
  }

  deleteJourney(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
