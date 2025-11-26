import { Component, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTable, MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CandidateService } from '../../services/candidate.service';
import { Candidate } from '../../models/candidate.model';
import { Subscription } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-candidates-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, TranslateModule],
  templateUrl: './candidates-table.component.html'
})
export class CandidatesTableComponent implements OnDestroy {
  displayedColumns = ['name', 'surname', 'seniority', 'years', 'availability', 'actions'];
  dataSource = new MatTableDataSource<Candidate>([]);
  private sub: Subscription;

  @ViewChild(MatTable) table!: MatTable<Candidate>;

  constructor(private candidateService: CandidateService) {
    this.sub = this.candidateService.candidates$.subscribe(list => {
      this.dataSource.data = list;
      if (this.table) this.table.renderRows();
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  clearTable() {
    this.candidateService.clearAll();
    this.dataSource.data = [];
    if (this.table) {
      this.table.renderRows();
    }
  }

  removeCandidate(index: number) {
    this.candidateService.removeCandidate(index);
  }
}
