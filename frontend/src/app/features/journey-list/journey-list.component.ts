import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatMenuModule } from '@angular/material/menu';
import { JourneyService } from '../../core/services';
import { Journey, Domain, JourneyStatus } from '../../core/models';
import { JourneyFormDialogComponent, JourneyFormDialogData } from '../../shared/dialogs/journey-form-dialog.component';

@Component({
  selector: 'app-journey-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatMenuModule
  ],
  template: `
    <div class="journey-list-container">
      <header class="page-header">
        <div>
          <h1>Client Journeys</h1>
          <p>Map institutional workflows and generate Systems Analyst artifacts</p>
        </div>
        <button mat-raised-button color="primary" (click)="openCreateDialog()">
          <mat-icon>add</mat-icon>
          New Journey
        </button>
      </header>

      @if (loading) {
        <div class="loading-container">
          <mat-spinner diameter="48"></mat-spinner>
        </div>
      } @else if (journeys.length === 0) {
        <div class="empty-state">
          <mat-icon>map</mat-icon>
          <h2>No journeys yet</h2>
          <p>Create your first client journey to start mapping workflows</p>
          <button mat-raised-button color="primary" (click)="openCreateDialog()">
            <mat-icon>add</mat-icon>
            Create Journey
          </button>
        </div>
      } @else {
        <div class="journey-grid">
          @for (journey of journeys; track journey.id) {
            <mat-card class="journey-card" (click)="viewJourney(journey)">
              <mat-card-header>
                <mat-card-title>{{ journey.name }}</mat-card-title>
                <mat-card-subtitle>
                  <mat-chip-set>
                    <mat-chip [class]="'domain-' + journey.domain.toLowerCase()">
                      {{ journey.domain }}
                    </mat-chip>
                    <mat-chip [class]="'status-' + journey.status.toLowerCase()">
                      {{ journey.status }}
                    </mat-chip>
                  </mat-chip-set>
                </mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p>{{ journey.description }}</p>
                <div class="journey-meta">
                  <small>Updated: {{ journey.updatedAt | date:'short' }}</small>
                </div>
              </mat-card-content>
              <mat-card-actions align="end">
                <button mat-icon-button (click)="openEditDialog(journey, $event)" matTooltip="Edit">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button (click)="deleteJourney(journey, $event)" matTooltip="Delete">
                  <mat-icon>delete</mat-icon>
                </button>
              </mat-card-actions>
            </mat-card>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .journey-list-container {
      padding: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
    }

    .page-header h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 500;
    }

    .page-header p {
      margin: 4px 0 0;
      color: #666;
    }

    .loading-container {
      display: flex;
      justify-content: center;
      padding: 48px;
    }

    .empty-state {
      text-align: center;
      padding: 64px 24px;
      color: #666;
    }

    .empty-state mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ccc;
    }

    .empty-state h2 {
      margin: 16px 0 8px;
    }

    .journey-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 24px;
    }

    .journey-card {
      cursor: pointer;
      transition: box-shadow 0.2s, transform 0.2s;
    }

    .journey-card:hover {
      box-shadow: 0 4px 20px rgba(0,0,0,0.12);
      transform: translateY(-2px);
    }

    .journey-card mat-card-content p {
      color: #555;
      margin-bottom: 12px;
    }

    .journey-meta {
      color: #999;
    }

    .domain-onboarding { background-color: #e3f2fd !important; color: #1565c0 !important; }
    .domain-trade { background-color: #fff3e0 !important; color: #e65100 !important; }
    .domain-servicing { background-color: #f3e5f5 !important; color: #7b1fa2 !important; }

    .status-draft { background-color: #fafafa !important; color: #757575 !important; }
    .status-reviewed { background-color: #fff8e1 !important; color: #f57f17 !important; }
    .status-ready { background-color: #e8f5e9 !important; color: #2e7d32 !important; }
  `]
})
export class JourneyListComponent implements OnInit {
  journeys: Journey[] = [];
  loading = true;

  constructor(
    private journeyService: JourneyService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadJourneys();
  }

  loadJourneys(): void {
    this.loading = true;
    this.journeyService.getAllJourneys().subscribe({
      next: (journeys) => {
        this.journeys = journeys;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  viewJourney(journey: Journey): void {
    this.router.navigate(['/journeys', journey.id]);
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(JourneyFormDialogComponent, {
      data: { mode: 'create' } as JourneyFormDialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.journeyService.createJourney(result).subscribe({
          next: (journey) => {
            this.journeys.push(journey);
          }
        });
      }
    });
  }

  openEditDialog(journey: Journey, event: Event): void {
    event.stopPropagation();
    const dialogRef = this.dialog.open(JourneyFormDialogComponent, {
      data: { journey, mode: 'edit' } as JourneyFormDialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.journeyService.updateJourney(journey.id, result).subscribe({
          next: (updated) => {
            const index = this.journeys.findIndex(j => j.id === journey.id);
            if (index !== -1) {
              this.journeys[index] = updated;
            }
          }
        });
      }
    });
  }

  deleteJourney(journey: Journey, event: Event): void {
    event.stopPropagation();
    if (confirm(`Are you sure you want to delete "${journey.name}"?`)) {
      this.journeyService.deleteJourney(journey.id).subscribe({
        next: () => {
          this.journeys = this.journeys.filter(j => j.id !== journey.id);
        }
      });
    }
  }
}
