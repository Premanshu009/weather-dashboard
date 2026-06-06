import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { WeatherService } from './weather.service';

describe('WeatherService', () => {
  let service: WeatherService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        WeatherService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(WeatherService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should generate high-fidelity mock data if api key is missing', (done) => {
    // Under our setup environment.openWeatherMapApiKey is empty
    service.getWeather('Paris').subscribe({
      next: (data) => {
        expect(data).toBeTruthy();
        expect(data.current.cityName).toBe('Paris');
        expect(data.forecast.length).toBe(7);
        expect(data.analytics.avgTemp).toBeDefined();
        done();
      },
      error: () => {
        fail('Should not throw error, should fall back to mock data');
        done();
      }
    });
  });

  it('should generate mock location data for coordinate search if key is missing', (done) => {
    service.getWeatherByCoords(48.8566, 2.3522).subscribe({
      next: (data) => {
        expect(data).toBeTruthy();
        expect(data.current.cityName).toBe('Current Location');
        expect(data.forecast.length).toBe(7);
        done();
      },
      error: () => {
        fail('Should not throw error');
        done();
      }
    });
  });
});
