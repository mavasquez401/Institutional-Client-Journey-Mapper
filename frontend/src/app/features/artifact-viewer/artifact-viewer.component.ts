import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatExpansionModule } from '@angular/material/expansion';
import { ArtifactService } from '../../core/services';
import { ArtifactOutput, UserStory, AcceptanceCriteria, UATChecklistItem } from '../../core/models';

@Component({
  selector: 'app-artifact-viewer',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatButtonToggleModule,
    MatSnackBarModule,
    MatExpansionModule
  ],
  template: `
    <div class="artifact-viewer-container">
      @if (loading) {
        <div class="loading-container">
          <mat-spinner diameter="48"></mat-spinner>
          <p>Generating artifacts...</p>
        </div>
      } @else if (artifacts) {
        <header class="page-header">
          <div class="header-left">
            <button mat-icon-button (click)="goBack()">
              <mat-icon>arrow_back</mat-icon>
            </button>
            <div>
              <h1>{{ artifacts.journeyName }} - Artifacts</h1>
              <small>Generated: {{ artifacts.generatedAt | date:'medium' }}</small>
            </div>
          </div>
          <div class="header-actions">
            <mat-button-toggle-group [value]="state" (change)="onStateChange($event.value)">
              <mat-button-toggle value="current">Current State</mat-button-toggle>
              <mat-button-toggle value="future">Future State</mat-button-toggle>
            </mat-button-toggle-group>
            <button mat-raised-button color="primary" (click)="exportJson()">
              <mat-icon>download</mat-icon>
              Export JSON
            </button>
          </div>
        </header>

        <mat-card class="summary-card">
          <mat-card-header>
            <mat-card-title>Journey Summary</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <ul>
              @for (item of artifacts.summary; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </mat-card-content>
        </mat-card>

        <mat-tab-group>
          <mat-tab label="User Stories ({{ artifacts.stories.length }})">
            <div class="tab-content">
              @for (story of artifacts.stories; track story.id; let i = $index) {
                <mat-card class="story-card">
                  <mat-card-header>
                    <mat-card-title>Story {{ i + 1 }}</mat-card-title>
                    <button mat-icon-button (click)="copyStory(story)" matTooltip="Copy to clipboard">
                      <mat-icon>content_copy</mat-icon>
                    </button>
                  </mat-card-header>
                  <mat-card-content>
                    <div class="story-content">
                      <p><strong>As a</strong> {{ story.asA }},</p>
                      <p><strong>I want</strong> {{ story.iWant }},</p>
                      <p><strong>So that</strong> {{ story.soThat }}.</p>
                    </div>
                  </mat-card-content>
                </mat-card>
              }
            </div>
          </mat-tab>

          <mat-tab label="Acceptance Criteria ({{ artifacts.acceptanceCriteria.length }})">
            <div class="tab-content">
              @for (criteria of artifacts.acceptanceCriteria; track criteria.id; let i = $index) {
                <mat-card class="criteria-card">
                  <mat-card-header>
                    <mat-card-title>AC {{ i + 1 }}</mat-card-title>
                    <button mat-icon-button (click)="copyCriteria(criteria)" matTooltip="Copy to clipboard">
                      <mat-icon>content_copy</mat-icon>
                    </button>
                  </mat-card-header>
                  <mat-card-content>
                    <div class="criteria-content">
                      <p><strong>Given</strong> {{ criteria.given }},</p>
                      <p><strong>When</strong> {{ criteria.when }},</p>
                      <p><strong>Then</strong> {{ criteria.then }}.</p>
                    </div>
                  </mat-card-content>
                </mat-card>
              }
            </div>
          </mat-tab>

          <mat-tab label="UAT Checklist ({{ artifacts.uatChecklist.length }})">
            <div class="tab-content">
              <div class="uat-categories">
                @for (category of uatCategories; track category.key) {
                  <mat-expansion-panel>
                    <mat-expansion-panel-header>
                      <mat-panel-title>
                        <mat-icon [class]="'category-icon ' + category.key">{{ category.icon }}</mat-icon>
                        {{ category.label }}
                      </mat-panel-title>
                      <mat-panel-description>
                        {{ getChecklistByCategory(category.key).length }} items
                      </mat-panel-description>
                    </mat-expansion-panel-header>
                    <div class="checklist-items">
                      @for (item of getChecklistByCategory(category.key); track item.id) {
                        <mat-card class="checklist-card">
                          <mat-card-content>
                            <div class="checklist-item">
                              <mat-icon class="check-icon">check_box_outline_blank</mat-icon>
                              <div class="checklist-details">
                                <p class="description">{{ item.description }}</p>
                                <p class="expected"><strong>Expected:</strong> {{ item.expectedResult }}</p>
                              </div>
                              <button mat-icon-button (click)="copyChecklist(item)" matTooltip="Copy">
                                <mat-icon>content_copy</mat-icon>
                              </button>
                            </div>
                          </mat-card-content>
                        </mat-card>
                      }
                    </div>
                  </mat-expansion-panel>
                }
              </div>
            </div>
          </mat-tab>
        </mat-tab-group>
      }
    </div>
  `,
  styles: [`
    .artifact-viewer-container {
      padding: 24px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 48px;
      gap: 16px;
      color: #666;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 16px;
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

    .header-left small {
      color: #666;
    }

    .header-actions {
      display: flex;
      gap: 16px;
      align-items: center;
    }

    .summary-card {
      margin-bottom: 24px;
    }

    .summary-card ul {
      margin: 0;
      padding-left: 20px;
    }

    .summary-card li {
      margin-bottom: 4px;
    }

    .tab-content {
      padding: 24px 0;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .story-card, .criteria-card {
      position: relative;
    }

    .story-card mat-card-header,
    .criteria-card mat-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .story-content, .criteria-content {
      background: #f5f5f5;
      padding: 16px;
      border-radius: 8px;
      font-size: 15px;
      line-height: 1.6;
    }

    .story-content p, .criteria-content p {
      margin: 0 0 8px;
    }

    .story-content p:last-child, .criteria-content p:last-child {
      margin-bottom: 0;
    }

    .uat-categories {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .category-icon {
      margin-right: 8px;
    }

    .category-icon.happy-path { color: #4caf50; }
    .category-icon.validation-failure { color: #ff9800; }
    .category-icon.integration-failure { color: #f44336; }
    .category-icon.compliance { color: #9c27b0; }

    .checklist-items {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding-top: 8px;
    }

    .checklist-card {
      background: #fafafa;
    }

    .checklist-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .check-icon {
      color: #999;
      flex-shrink: 0;
    }

    .checklist-details {
      flex: 1;
    }

    .checklist-details .description {
      margin: 0 0 4px;
      font-weight: 500;
    }

    .checklist-details .expected {
      margin: 0;
      font-size: 13px;
      color: #666;
    }
  `]
})
export class ArtifactViewerComponent implements OnInit {
  artifacts: ArtifactOutput | null = null;
  loading = true;
  state: 'current' | 'future' = 'current';
  journeyId: string = '';

  uatCategories = [
    { key: 'happy-path', label: 'Happy Path', icon: 'check_circle' },
    { key: 'validation-failure', label: 'Validation Failures', icon: 'warning' },
    { key: 'integration-failure', label: 'Integration Failures', icon: 'error' },
    { key: 'compliance', label: 'Compliance Checks', icon: 'verified_user' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private artifactService: ArtifactService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.journeyId = this.route.snapshot.paramMap.get('id') || '';
    if (this.journeyId) {
      this.loadArtifacts();
    }
  }

  loadArtifacts(): void {
    this.loading = true;
    this.artifactService.generateArtifacts(this.journeyId, this.state).subscribe({
      next: (artifacts) => {
        this.artifacts = artifacts;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.router.navigate(['/journeys', this.journeyId]);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/journeys', this.journeyId]);
  }

  onStateChange(state: 'current' | 'future'): void {
    this.state = state;
    this.loadArtifacts();
  }

  exportJson(): void {
    if (this.artifacts) {
      this.artifactService.exportToJson(this.artifacts);
      this.showSnackbar('Artifacts exported successfully');
    }
  }

  copyStory(story: UserStory): void {
    const text = `As a ${story.asA},\nI want ${story.iWant},\nSo that ${story.soThat}.`;
    this.copyToClipboard(text);
  }

  copyCriteria(criteria: AcceptanceCriteria): void {
    const text = `Given ${criteria.given},\nWhen ${criteria.when},\nThen ${criteria.then}.`;
    this.copyToClipboard(text);
  }

  copyChecklist(item: UATChecklistItem): void {
    const text = `${item.description}\nExpected: ${item.expectedResult}`;
    this.copyToClipboard(text);
  }

  getChecklistByCategory(category: string): UATChecklistItem[] {
    return this.artifacts?.uatChecklist.filter(item => item.category === category) || [];
  }

  private copyToClipboard(text: string): void {
    this.artifactService.copyToClipboard(text).then(() => {
      this.showSnackbar('Copied to clipboard');
    });
  }

  private showSnackbar(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 2000 });
  }
}
