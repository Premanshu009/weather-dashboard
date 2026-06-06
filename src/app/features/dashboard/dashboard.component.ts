import { Component, OnInit, OnDestroy, inject, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, catchError, takeUntil, filter, map } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth.service';
import { WeatherService } from '../../core/services/weather.service';
import { CurrentWeather, ForecastDay, WeatherAnalytics } from '../../models/weather.model';
import { SearchBoxComponent } from '../../shared/components/search-box/search-box.component';
import { WeatherCardComponent } from '../../shared/components/weather-card/weather-card.component';
import { ForecastCardComponent } from '../../shared/components/forecast-card/forecast-card.component';
import { AnalyticsCardComponent } from '../../shared/components/analytics-card/analytics-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    SearchBoxComponent,
    WeatherCardComponent,
    ForecastCardComponent,
    AnalyticsCardComponent
  ],
  template: `
    <div class="min-h-screen flex flex-col relative pb-12">
      <!-- Header Section -->
      <header class="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-white/10 shadow-lg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <!-- Logo & Title -->
          <div class="flex items-center space-x-3 flex-shrink-0">
            <div class="p-2 bg-gradient-to-tr from-sky-500 to-indigo-500 text-white rounded-xl shadow-md shadow-sky-500/10">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <span class="text-xl font-extrabold tracking-tight text-white hidden sm:block">AETHER WEATHER</span>
          </div>

          <!-- Search Component -->
          <div class="flex-grow flex justify-center max-w-lg">
            <app-search-box (search)="onSearch($event)"></app-search-box>
          </div>

          <!-- User & Logout -->
          <div class="flex items-center space-x-4 flex-shrink-0">
            <button
              (click)="onLogout()"
              class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 rounded-xl text-xs font-bold transition-all duration-200 flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
            >
              <span>Logout</span>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Blue Progress Bar -->
        @if (isLoading) {
          <div class="h-1 w-full bg-slate-900 overflow-hidden relative">
            <div class="absolute h-full bg-sky-500 w-1/3 animate-progress"></div>
          </div>
        }
      </header>

      <!-- Main Dashboard Container -->
      <main class="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <!-- Error State Card -->
        @if (error) {
          <div class="max-w-2xl mx-auto my-8 p-6 bg-amber-500/10 border border-amber-500/20 text-amber-300 rounded-2xl shadow-xl flex flex-col items-center text-center space-y-4 animate-fade-in">
            <div class="p-3 bg-amber-500/20 rounded-full text-amber-400">
              <svg class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h3 class="text-lg font-bold text-white mb-1">Search Attempt Failed</h3>
              <p class="text-sm text-slate-400 max-w-md">{{ error }}</p>
            </div>
            <button
              (click)="retry()"
              class="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              Retry Request
            </button>
          </div>
        }

        <!-- Loading Skeleton States -->
        @if (isLoading && !weatherData) {
          <div class="space-y-8 animate-pulse">
            <!-- Grid: Current & Analytics Skeletons -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div class="lg:col-span-2 h-[350px] shimmer-bg"></div>
              <div class="h-[350px] shimmer-bg"></div>
            </div>

            <!-- Forecast Skeletons -->
            <div>
              <div class="h-6 w-48 bg-slate-800/50 rounded mb-4"></div>
              <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
                @for (i of [1, 2, 3, 4, 5, 6, 7]; track i) {
                  <div class="h-[180px] shimmer-bg"></div>
                }
              </div>
            </div>
          </div>
        }

        <!-- Active Weather Analytics View -->
        @if (weatherData && !error) {
          <div class="space-y-8 animate-fade-in" [class.opacity-50]="isLoading">
            <!-- Grid Layout: Today's Weather Card + Analytics summary -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <!-- Left Component: Main Card -->
              <div class="lg:col-span-2">
                <app-weather-card [weather]="weatherData.current"></app-weather-card>
              </div>

              <!-- Right Component: Analytics -->
              <div>
                <app-analytics-card [analytics]="weatherData.analytics"></app-analytics-card>
              </div>
            </div>

            <!-- 7-Day Forecast Row -->
            <div>
              <h3 class="text-xl font-bold tracking-tight text-white mb-4 flex items-center space-x-2">
                <svg class="w-5 h-5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>7-Day Weather Forecast</span>
              </h3>
              
              <!-- Responsive cards grid -->
              <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
                @for (day of weatherData.forecast; track day.dayName) {
                  <app-forecast-card [forecast]="day"></app-forecast-card>
                }
              </div>
            </div>
          </div>
        }
      </main>
    </div>
  `
})
export class DashboardComponent implements OnInit, OnDestroy {
  private readonly destroyRef = inject(DestroyRef);
  private readonly authService = inject(AuthService);
  private readonly weatherService = inject(WeatherService);

  // Loading, data, and error state tracking
  isLoading = false;
  error: string | null = null;
  weatherData: { current: CurrentWeather; forecast: ForecastDay[]; analytics: WeatherAnalytics } | null = null;

  // Track search arguments to retry queries properly
  private lastSearchedCity: string | null = null;
  private lastSearchedCoords: { lat: number; lon: number } | null = null;

  // RxJS pipeline subject for search triggers
  private readonly searchSubject = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  ngOnInit(): void {
    // 1. Initialize typing search subscription with: debounceTime, distinctUntilChanged, switchMap
    this.searchSubject.pipe(
      debounceTime(500),
      map(term => term.trim()),
      filter(term => term.length > 0),
      distinctUntilChanged(),
      switchMap(city => {
        this.isLoading = true;
        this.error = null;
        this.lastSearchedCity = city;
        this.lastSearchedCoords = null; // Clear coordinates since name search is active
        return this.weatherService.getWeather(city).pipe(
          catchError(err => {
            this.error = err.message || 'An error occurred fetching weather.';
            this.isLoading = false;
            return of(null);
          })
        );
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (data) => {
        if (data) {
          this.weatherData = data;
          this.isLoading = false;
        }
      }
    });

    // 2. Perform Geolocation detection on component initialization
    this.detectUserLocation();

    this.destroyRef.onDestroy(() => this.ngOnDestroy());
  }

  onSearch(city: string): void {
    if (city.trim()) {
      this.searchSubject.next(city);
    }
  }

  detectUserLocation(): void {
    this.isLoading = true;
    this.error = null;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          this.lastSearchedCoords = { lat, lon };
          this.lastSearchedCity = null;

          this.weatherService.getWeatherByCoords(lat, lon).subscribe({
            next: (data) => {
              this.weatherData = data;
              this.isLoading = false;
            },
            error: (err) => {
              console.error('Failed to get weather from geolocation.', err);
              this.error = err.message || 'Could not fetch weather for coordinates.';
              this.isLoading = false;
            }
          });
        },
        (err) => {
          // Geolocation prompt blocked or error, fallback to Bengaluru
          console.warn('Geolocation blocked or failed. Loading default city Bengaluru.', err);
          this.searchSubject.next('Bengaluru');
        }
      );
    } else {
      // Browser does not support geolocation, fallback to Bengaluru
      console.warn('Geolocation not supported. Loading default city Bengaluru.');
      this.searchSubject.next('Bengaluru');
    }
  }

  retry(): void {
    this.error = null;
    this.isLoading = true;

    if (this.lastSearchedCoords) {
      const { lat, lon } = this.lastSearchedCoords;
      this.weatherService.getWeatherByCoords(lat, lon).subscribe({
        next: (data) => {
          this.weatherData = data;
          this.isLoading = false;
        },
        error: (err) => {
          this.error = err.message || 'Failed to get weather.';
          this.isLoading = false;
        }
      });
    } else if (this.lastSearchedCity) {
      // Bypass debouncing latency for direct retry action
      this.weatherService.getWeather(this.lastSearchedCity).subscribe({
        next: (data) => {
          this.weatherData = data;
          this.isLoading = false;
        },
        error: (err) => {
          this.error = err.message || 'Failed to get weather.';
          this.isLoading = false;
        }
      });
    } else {
      this.detectUserLocation();
    }
  }

  onLogout(): void {
    this.authService.logout();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
