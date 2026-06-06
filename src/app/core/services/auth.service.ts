import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly router = inject(Router);
  private readonly storageKey = 'weather_dashboard_auth';

  // WritableSignal for reactive authentication state tracking
  private readonly _isAuthenticated = signal<boolean>(this.checkInitialAuth());

  // Public read-only signal exposing auth state
  public readonly isAuthenticated = computed(() => this._isAuthenticated());

  private checkInitialAuth(): boolean {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem(this.storageKey) === 'true';
    }
    return false;
  }

  login(email: string, password: string): Observable<boolean> {
    // Validate credentials (any non-empty email and password for demo/mock auth)
    if (email && password && email.includes('@')) {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(this.storageKey, 'true');
      }
      this._isAuthenticated.set(true);
      
      // Simulate API latency
      return of(true).pipe(
        delay(800)
      );
    } else {
      return throwError(() => new Error('Invalid email or password format.'));
    }
  }

  logout(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(this.storageKey);
    }
    this._isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }
}
