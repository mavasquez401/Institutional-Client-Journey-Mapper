import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { JourneyService, StepService } from '../../core/services';
import { Journey, Step, RiskFlag } from '../../core/models';
import { StepFormDialogComponent, StepFormDialogData } from '../../shared/dialogs/step-form-dialog.component';

@Component({
  selector: 'app-journey-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatDividerModule,
    DragDropModule
  ],
  template: `
    <div class="journey-detail-container">
      @if (loading) {
        <div class="loading-container">
          <mat-spinner diameter="48"></mat-spinner>
        </div>
      } @else if (journey) {
        <header class="page-header">
          <div class="header-left">
            <button mat-icon-button (click)="goBack()">
              <mat-icon>arrow_back</mat-icon>
            </button>
            <div>
              <h1>{{ journey.name }}</h1>
              <mat-chip-set>
                <mat-chip [class]="'domain-' + journey.domain.toLowerCase()">
                  {{ journey.domain }}
                </mat-chip>
                <mat-chip [class]="'status-' + journey.status.toLowerCase()">
                  {{ journey.status }}
                </mat-chip>
              </mat-chip-set>
            </div>
          </div>
          <div class="header-actions">
            <button mat-raised-button (click)="openAddStepDialog()">
              <mat-icon>add</mat-icon>
              Add Step
            </button>
            <button mat-raised-button color="primary" (click)="viewArtifacts()" [disabled]="steps.length === 0">
              <mat-icon>description</mat-icon>
              Generate Artifacts
            </button>
          </div>
        </header>

        <p class="journey-description">{{ journey.description }}</p>

        @if (steps.length === 0) {
          <div class="empty-state">
            <mat-icon>account_tree</mat-icon>
            <h2>No steps defined</h2>
            <p>Add steps to map out the client journey workflow</p>
            <button mat-raised-button color="primary" (click)="openAddStepDialog()">
              <mat-icon>add</mat-icon>
              Add First Step
            </button>
          </div>
        } @else {
          <div class="steps-container" cdkDropList (cdkDropListDropped)="onStepDrop($event)">
            @for (step of steps; track step.id; let i = $index) {
              <mat-card class="step-card" cdkDrag>
                <div class="step-drag-handle" cdkDragHandle>
                  <mat-icon>drag_indicator</mat-icon>
                </div>
                <div class="step-number">{{ i + 1 }}</div>
                <div class="step-content">
                  <div class="step-header">
                    <h3>{{ step.name }}</h3>
                    <div class="step-actions">
                      <button mat-icon-button (click)="openEditStepDialog(step)" matTooltip="Edit">
                        <mat-icon>edit</mat-icon>
                      </button>
                      <button mat-icon-button (click)="deleteStep(step)" matTooltip="Delete">
                        <mat-icon>delete</mat-icon>
                      </button>
                    </div>
                  </div>
                  <div class="step-details">
                    <div class="detail-row">
                      <span class="label">Actor:</span>
                      <mat-chip class="actor-chip">{{ step.actor }}</mat-chip>
                      @if (step.handoffTo) {
                        <mat-icon class="handoff-arrow">arrow_forward</mat-icon>
                        <mat-chip class="actor-chip">{{ step.handoffTo }}</mat-chip>
                      }
                    </div>
                    <div class="detail-row">
                      <span class="label">System:</span>
                      <span>{{ step.system }}</span>
                    </div>
                    <div class="detail-row">
                      <span class="label">Input:</span>
                      <span>{{ step.input }}</span>
                    </div>
                    <div class="detail-row">
                      <span class="label">Output:</span>
                      <span>{{ step.output }}</span>
                    </div>
                    @if (step.slaMinutes) {
                      <div class="detail-row">
                        <span class="label">SLA:</span>
                        <span>{{ step.slaMinutes }} minutes</span>
                      </div>
                    }
                    @if (step.riskFlags.length > 0) {
                      <div class="detail-row risk-flags">
                        <span class="label">Risk Flags:</span>
                        <mat-chip-set>
                          @for (flag of step.riskFlags; track flag) {
                            <mat-chip [class]="'risk-' + flag.toLowerCase()">
                              <mat-icon class="risk-icon">{{ getRiskIcon(flag) }}</mat-icon>
                              {{ flag }}
                            </mat-chip>
                          }
                        </mat-chip-set>
                      </div>
                    }
                    @if (step.painPoint) {
                      <div class="detail-row pain-point">
                        <span class="label">Pain Point:</span>
                        <span class="pain-text">{{ step.painPoint }}</span>
                        @if (step.rootCauseCategory) {
                          <mat-chip class="root-cause-chip">{{ step.rootCauseCategory }}</mat-chip>
                        }
                      </div>
                    }
                  </div>
                </div>
                @if (i < steps.length - 1) {
                  <div class="step-connector">
                    <mat-icon>arrow_downward</mat-icon>
                  </div>
                }
              </mat-card>
            }
          </div>
        }
      }
    </div>
  `,
  styles: [`
    .journey-detail-container {
      padding: 24px;
      max-width: 900px;
      margin: 0 auto;
    }

    .loading-container {
      display: flex;
      justify-content: center;
      padding: 48px;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 16px;
    }

    .header-left {
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }

    .header-left h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 500;
    }

    .header-actions {
      display: flex;
      gap: 8px;
    }

    .journey-description {
      color: #666;
      margin-bottom: 24px;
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

    .steps-container {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .step-card {
      display: flex;
      padding: 16px;
      position: relative;
    }

    .step-drag-handle {
      cursor: move;
      color: #ccc;
      display: flex;
      align-items: center;
      padding-right: 12px;
    }

    .step-drag-handle:hover {
      color: #666;
    }

    .step-number {
      width: 32px;
      height: 32px;
      background: #1976d2;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 500;
      flex-shrink: 0;
      margin-right: 16px;
    }

    .step-content {
      flex: 1;
    }

    .step-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .step-header h3 {
      margin: 0 0 12px;
      font-size: 16px;
      font-weight: 500;
    }

    .step-actions {
      display: flex;
      gap: 4px;
    }

    .step-details {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .detail-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }

    .detail-row .label {
      font-weight: 500;
      color: #666;
      min-width: 80px;
    }

    .handoff-arrow {
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: #666;
    }

    .actor-chip {
      font-size: 12px;
    }

    .risk-flags mat-chip-set {
      display: inline-flex;
    }

    .risk-icon {
      font-size: 14px;
      width: 14px;
      height: 14px;
      margin-right: 4px;
    }

    .risk-pii { background-color: #ffebee !important; color: #c62828 !important; }
    .risk-finra { background-color: #fff3e0 !important; color: #e65100 !important; }
    .risk-sox { background-color: #fce4ec !important; color: #ad1457 !important; }

    .pain-point .pain-text {
      color: #d32f2f;
      font-style: italic;
    }

    .root-cause-chip {
      font-size: 11px;
      background-color: #fff8e1 !important;
      color: #f57f17 !important;
    }

    .step-connector {
      position: absolute;
      bottom: -20px;
      left: 50%;
      transform: translateX(-50%);
      color: #ccc;
      z-index: 1;
    }

    .domain-onboarding { background-color: #e3f2fd !important; color: #1565c0 !important; }
    .domain-trade { background-color: #fff3e0 !important; color: #e65100 !important; }
    .domain-servicing { background-color: #f3e5f5 !important; color: #7b1fa2 !important; }

    .status-draft { background-color: #fafafa !important; color: #757575 !important; }
    .status-reviewed { background-color: #fff8e1 !important; color: #f57f17 !important; }
    .status-ready { background-color: #e8f5e9 !important; color: #2e7d32 !important; }

    .cdk-drag-preview {
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    }

    .cdk-drag-placeholder {
      opacity: 0.3;
    }

    .cdk-drag-animating {
      transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
    }
  `]
})
export class JourneyDetailComponent implements OnInit {
  journey: Journey | null = null;
  steps: Step[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private journeyService: JourneyService,
    private stepService: StepService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadJourney(id);
    }
  }

  loadJourney(id: string): void {
    this.loading = true;
    this.journeyService.getJourneyById(id).subscribe({
      next: (journey) => {
        this.journey = journey;
        this.steps = journey.steps || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.router.navigate(['/']);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  viewArtifacts(): void {
    if (this.journey) {
      this.router.navigate(['/journeys', this.journey.id, 'artifacts']);
    }
  }

  openAddStepDialog(): void {
    const dialogRef = this.dialog.open(StepFormDialogComponent, {
      data: { mode: 'create' } as StepFormDialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && this.journey) {
        this.stepService.createStep(this.journey.id, result).subscribe({
          next: (step) => {
            this.steps.push(step);
          }
        });
      }
    });
  }

  openEditStepDialog(step: Step): void {
    const dialogRef = this.dialog.open(StepFormDialogComponent, {
      data: { step, mode: 'edit' } as StepFormDialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.stepService.updateStep(step.id, result).subscribe({
          next: (updated) => {
            const index = this.steps.findIndex(s => s.id === step.id);
            if (index !== -1) {
              this.steps[index] = updated;
            }
          }
        });
      }
    });
  }

  deleteStep(step: Step): void {
    if (confirm(`Are you sure you want to delete "${step.name}"?`)) {
      this.stepService.deleteStep(step.id).subscribe({
        next: () => {
          this.steps = this.steps.filter(s => s.id !== step.id);
          // Reindex remaining steps
          this.steps.forEach((s, i) => s.order = i + 1);
        }
      });
    }
  }

  onStepDrop(event: CdkDragDrop<Step[]>): void {
    if (event.previousIndex !== event.currentIndex) {
      const step = this.steps[event.previousIndex];
      moveItemInArray(this.steps, event.previousIndex, event.currentIndex);

      // Update order on backend
      this.stepService.reorderStep(step.id, event.currentIndex + 1).subscribe({
        next: (updatedSteps) => {
          this.steps = updatedSteps;
        }
      });
    }
  }

  getRiskIcon(flag: RiskFlag): string {
    const icons: Record<RiskFlag, string> = {
      [RiskFlag.PII]: 'security',
      [RiskFlag.FINRA]: 'gavel',
      [RiskFlag.SOX]: 'verified_user'
    };
    return icons[flag];
  }
}
