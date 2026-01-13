import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatToolbarModule, MatIconModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary" class="app-toolbar">
      <mat-icon class="logo-icon">account_tree</mat-icon>
      <span class="app-title">Institutional Client Journey Mapper</span>
    </mat-toolbar>
    <main class="app-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .app-toolbar {
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .logo-icon {
      margin-right: 12px;
    }

    .app-title {
      font-weight: 500;
      font-size: 20px;
    }

    .app-content {
      min-height: calc(100vh - 64px);
      background: #fafafa;
    }
  `]
})
export class AppComponent {}
