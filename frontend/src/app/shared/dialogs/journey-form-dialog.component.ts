import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Domain, JourneyStatus, Journey } from '../../core/models';

export interface JourneyFormDialogData {
  journey?: Journey;
  mode: 'create' | 'edit';
}

@Component({
  selector: 'app-journey-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.mode === 'create' ? 'Create New Journey' : 'Edit Journey' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="journey-form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Journey Name</mat-label>
          <input matInput formControlName="name" placeholder="e.g., Institutional Account Onboarding">
          @if (form.get('name')?.hasError('required') && form.get('name')?.touched) {
            <mat-error>Name is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Domain</mat-label>
          <mat-select formControlName="domain">
            @for (domain of domains; track domain) {
              <mat-option [value]="domain">{{ domain }}</mat-option>
            }
          </mat-select>
          @if (form.get('domain')?.hasError('required') && form.get('domain')?.touched) {
            <mat-error>Domain is required</mat-error>
          }
        </mat-form-field>

        @if (data.mode === 'edit') {
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Status</mat-label>
            <mat-select formControlName="status">
              @for (status of statuses; track status) {
                <mat-option [value]="status">{{ status }}</mat-option>
              }
            </mat-select>
          </mat-form-field>
        }

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="4"
            placeholder="Describe the end-to-end journey..."></textarea>
          @if (form.get('description')?.hasError('required') && form.get('description')?.touched) {
            <mat-error>Description is required</mat-error>
          }
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSubmit()" [disabled]="!form.valid">
        {{ data.mode === 'create' ? 'Create' : 'Save' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .journey-form {
      display: flex;
      flex-direction: column;
      min-width: 400px;
      gap: 8px;
    }
    .full-width {
      width: 100%;
    }
  `]
})
export class JourneyFormDialogComponent {
  form: FormGroup;
  domains = Object.values(Domain);
  statuses = Object.values(JourneyStatus);

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<JourneyFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: JourneyFormDialogData
  ) {
    this.form = this.fb.group({
      name: [data.journey?.name || '', Validators.required],
      domain: [data.journey?.domain || Domain.Onboarding, Validators.required],
      status: [data.journey?.status || JourneyStatus.Draft],
      description: [data.journey?.description || '', Validators.required]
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
