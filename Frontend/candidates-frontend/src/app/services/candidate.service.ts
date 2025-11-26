import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Candidate } from '../models/candidate.model';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class CandidateService {
  private readonly STORAGE_KEY = 'candidates_v1';
  private _candidates$ = new BehaviorSubject<Candidate[]>(this._loadFromStorage());

  constructor(private http: HttpClient) {}

  get candidates$(): Observable<Candidate[]> {
    return this._candidates$.asObservable();
  }

  private _saveLocal(candidate: Candidate) {
    const next = [...this._candidates$.value, candidate];
    this._candidates$.next(next);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(next));
  }

  private _loadFromStorage(): Candidate[] {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  uploadCandidate(formData: FormData) {
    return this.http.post<Candidate>('/api/candidates', formData).pipe(
      map(candidate => {
        this._saveLocal(candidate);
        return candidate;
      })
    );
  }

  clearAll() {
    this._candidates$.next([]);
    localStorage.removeItem(this.STORAGE_KEY);
  }

  removeCandidate(index: number) {
    const current = this._candidates$.value;
    if (index < 0 || index >= current.length) {
      return;
    }
    const next = current.filter((_, i) => i !== index);
    this._candidates$.next(next);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(next));
  }
}
