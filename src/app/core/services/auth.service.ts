import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly baseUrl = 'http://localhost:3000/api';
  private readonly storageKey = 'cats-app-user';

  private readonly currentUserSubject = new BehaviorSubject<User | null>(this.loadUserFromStorage());
  readonly currentUser$ = this.currentUserSubject.asObservable();

  constructor(private readonly http: HttpClient) {}

  private loadUserFromStorage(): User | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }

  private saveUserToStorage(user: User | null): void {
    if (user) {
      localStorage.setItem(this.storageKey, JSON.stringify(user));
    } else {
      localStorage.removeItem(this.storageKey);
    }
  }

  get isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string): Observable<User> {
    return this.http
      .get<User>(`${this.baseUrl}/login`, {
        params: { email, password },
      })
      .pipe(
        tap((user) => {
          this.currentUserSubject.next(user);
          this.saveUserToStorage(user);
        }),
      );
  }

  register(name: string, email: string, password: string): Observable<User> {
    return this.http
      .get<User>(`${this.baseUrl}/register`, {
        params: { name, email, password },
      })
      .pipe(
        tap((user) => {
          this.currentUserSubject.next(user);
          this.saveUserToStorage(user);
        }),
      );
  }

  logout(): void {
    this.currentUserSubject.next(null);
    this.saveUserToStorage(null);
  }
}
