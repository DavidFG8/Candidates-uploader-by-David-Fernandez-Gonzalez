import { Component } from '@angular/core';
import { CandidateFormComponent } from './components/candidates-form/candidates-form.component';
import { CandidatesTableComponent } from './components/candidates-table/candidates-table.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatTableModule,
    CandidateFormComponent,
    CandidatesTableComponent,
    TranslateModule
  ],
  template: `
    <mat-toolbar color="primary">
      {{ 'HOME.TITLE' | translate }}
      <span style="flex:1 1 auto"></span>
    </mat-toolbar>

    <div class="container">
      <app-candidate-form></app-candidate-form>
      <app-candidates-table></app-candidates-table>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
      display:flex;
      flex-direction:column;
      gap:20px;
      align-items:flex-start;
    }
  `]
})
export class AppComponent {
  constructor(private translate: TranslateService) {
    translate.setDefaultLang('en');
  }
}
