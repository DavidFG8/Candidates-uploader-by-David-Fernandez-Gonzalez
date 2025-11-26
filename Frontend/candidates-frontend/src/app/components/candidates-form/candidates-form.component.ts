import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroupDirective } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CandidateService } from '../../services/candidate.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClientModule } from '@angular/common/http';
import { CandidatesTableComponent } from '../candidates-table/candidates-table.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-candidate-form',
  standalone: true,
  imports: [
    CommonModule,
    CandidatesTableComponent,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    HttpClientModule,
    TranslateModule
  ],
  templateUrl: './candidates-form.component.html',
  styleUrls: ['./candidates-form.component.scss']
})
export class CandidateFormComponent {
  form = this.fb.group({
    name: ['', Validators.required],
    surname: ['', Validators.required]
  });
  file?: File | null = null;
  fileError = '';
  loading = false;
  @ViewChild('fileInput') fileInput?: ElementRef<HTMLInputElement>;
  @ViewChild(FormGroupDirective) formDirective?: FormGroupDirective;

  constructor(
    private fb: FormBuilder,
    private candidateService: CandidateService,
    private snack: MatSnackBar
  ) {}

  get name() { return this.form.get('name')!; }
  get surname() { return this.form.get('surname')!; }

  onFile(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) { this.file = null; return; }
    const f = input.files[0];
    if (!/\.(xlsx|xls|csv)$/i.test(f.name)) {
      this.fileError = 'Only Excel files allowed';
      this.file = null;
      if (this.fileInput) {
        this.fileInput.nativeElement.value = '';
      }
      return;
    }
    this.file = f;
    this.fileError = '';
  }

  submit() {
    if (this.form.invalid || !this.file) {
      this.fileError = this.file ? '' : 'File is required';
      return;
    }

    const fd = new FormData();
    fd.append('name', this.name.value || '');
    fd.append('surname', this.surname.value || '');
    fd.append('file', this.file);

    this.loading = true;
    this.candidateService.uploadCandidate(fd).subscribe({
      next: () => {
        this.loading = false;
        this.snack.open('Candidate uploaded', '', { duration: 2000 });
        this.resetForm();
      },
      error: (err) => {
        this.loading = false;
        console.error(err);
        this.snack.open('Upload failed', '', { duration: 4000 });
      }
    });
  }

  private resetForm() {
    if (this.formDirective) {
      this.formDirective.resetForm({
        name: '',
        surname: ''
      });
    } else {
      this.form.reset({
        name: '',
        surname: ''
      });
      Object.values(this.form.controls).forEach(control => {
        control.setErrors(null);
        control.markAsPristine();
        control.markAsUntouched();
        control.updateValueAndValidity({ onlySelf: true, emitEvent: false });
      });
    }
    this.file = null;
    this.fileError = '';
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }
}
