import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import { WeatherService } from '../../core/services/weather.service';
import { AuthService } from '../../core/services/auth.service';
import { CurrentWeather, ForecastDay, WeatherAnalytics } from '../../models/weather.model';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let weatherServiceSpy: jasmine.SpyObj<WeatherService>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  const mockWeatherData: { current: CurrentWeather; forecast: ForecastDay[]; analytics: WeatherAnalytics } = {
    current: {
      cityName: 'Paris',
      temp: 20,
      condition: 'Clear',
      description: 'clear sky',
      icon: '01d',
      feelsLike: 20,
      humidity: 50,
      windSpeed: 10,
      pressure: 1013
    },
    forecast: [
      { dayName: 'Monday', date: 'Jun 1', temp: 20, tempMin: 15, tempMax: 25, condition: 'Clear', description: 'clear sky', icon: '01d' }
    ],
    analytics: {
      avgTemp: 20,
      highestTemp: 25,
      lowestTemp: 15
    }
  };

  beforeEach(async () => {
    weatherServiceSpy = jasmine.createSpyObj('WeatherService', ['getWeather', 'getWeatherByCoords']);
    authServiceSpy = jasmine.createSpyObj('AuthService', ['logout']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    // Spy on geolocation
    const mockGeolocation = {
      getCurrentPosition: jasmine.createSpy('getCurrentPosition').and.callFake((success) => {
        success({
          coords: {
            latitude: 48.8566,
            longitude: 2.3522
          }
        });
      })
    };
    Object.defineProperty(navigator, 'geolocation', {
      value: mockGeolocation,
      writable: true
    });

    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        { provide: WeatherService, useValue: weatherServiceSpy },
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    weatherServiceSpy.getWeather.and.returnValue(of(mockWeatherData));
    weatherServiceSpy.getWeatherByCoords.and.returnValue(of(mockWeatherData));

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should attempt browser geolocation on initialization', () => {
    fixture.detectChanges();
    expect(navigator.geolocation.getCurrentPosition).toHaveBeenCalled();
    expect(weatherServiceSpy.getWeatherByCoords).toHaveBeenCalledWith(48.8566, 2.3522);
    expect(component.weatherData).toEqual(mockWeatherData);
  });

  it('should display error message if API weather search fails', fakeAsync(() => {
    fixture.detectChanges();
    weatherServiceSpy.getWeather.and.returnValue(throwError(() => new Error('City not found')));

    component.onSearch('InvalidCity');
    tick(500); // Wait for debounceTime(500)

    expect(weatherServiceSpy.getWeather).toHaveBeenCalledWith('InvalidCity');
    expect(component.error).toContain('City not found');
    expect(component.weatherData).toBeNull();
  }));

  it('should trigger logout and invoke AuthService', () => {
    fixture.detectChanges();
    component.onLogout();
    expect(authServiceSpy.logout).toHaveBeenCalled();
  });
});
