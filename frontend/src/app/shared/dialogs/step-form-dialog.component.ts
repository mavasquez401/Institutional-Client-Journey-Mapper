import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { Actor, RiskFlag, RootCauseCategory, Step } from '../../core/models';

export interface StepFormDialogData {
  step?: Step;
  mode: 'create' | 'edit';
}

@Component({
  selector: 'app-step-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatChipsModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.mode === 'create' ? 'Add New Step' : 'Edit Step' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="step-form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Step Name</mat-label>
          <input matInput formControlName="name" placeholder="e.g., Submit KYC Documentation">
          @if (form.get('name')?.hasError('required') && form.get('name')?.touched) {
            <mat-error>Name is required</mat-error>
          }
        </mat-form-field>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Actor</mat-label>
            <mat-select formControlName="actor">
              @for (actor of actors; track actor) {
                <mat-option [value]="actor">{{ actor }}</mat-option>
              }
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Handoff To</mat-label>
            <mat-select formControlName="handoffTo">
              <mat-option [value]="null">None</mat-option>
              @for (actor of actors; track actor) {
                <mat-option [value]="actor">{{ actor }}</mat-option>
              }
            </mat-select>
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>System</mat-label>
          <input matInput formControlName="system" placeholder="e.g., Salesforce, Internal Portal">
        </mat-form-field>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Input</mat-label>
            <input matInput formControlName="input" placeholder="What is needed to start this step?">
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Output</mat-label>
            <input matInput formControlName="output" placeholder="What does this step produce?">
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>SLA (minutes)</mat-label>
          <input matInput type="number" formControlName="slaMinutes" placeholder="Optional">
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Risk Flags</mat-label>
          <mat-select formControlName="riskFlags" multiple>
            @for (flag of riskFlags; track flag) {
              <mat-option [value]="flag">{{ flag }}</mat-option>
            }
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Pain Point</mat-label>
          <textarea matInput formControlName="painPoint" rows="2"
            placeholder="Any friction or issues with this step?"></textarea>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Root Cause Category</mat-label>
          <mat-select formControlName="rootCauseCategory">
            <mat-option [value]="null">None</mat-option>
            @for (category of rootCauseCategories; track category) {
              <mat-option [value]="category">{{ category }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSubmit()" [disabled]="!form.valid">
        {{ data.mode === 'create' ? 'Add Step' : 'Save' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .step-form {
      display: flex;
      flex-direction: column;
      min-width: 500px;
      gap: 8px;
    }
    .full-width {
      width: 100%;
    }
    .row {
      display: flex;
      gap: 16px;
    }
    .row mat-form-field {
      flex: 1;
    }
  `]
})
export class StepFormDialogComponent {
  form: FormGroup;
  actors = Object.values(Actor);
  riskFlags = Object.values(RiskFlag);
  rootCauseCategories = Object.values(RootCauseCategory);

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<StepFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: StepFormDialogData
  ) {
    this.form = this.fb.group({
      name: [data.step?.name || '', Validators.required],
      actor: [data.step?.actor || Actor.Client, Validators.required],
      system: [data.step?.system || '', Validators.required],
      input: [data.step?.input || '', Validators.required],
      output: [data.step?.output || '', Validators.required],
      handoffTo: [data.step?.handoffTo || null],
      slaMinutes: [data.step?.slaMinutes || null],
      riskFlags: [data.step?.riskFlags || []],
      painPoint: [data.step?.painPoint || null],
      rootCauseCategory: [data.step?.rootCauseCategory || null]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}
