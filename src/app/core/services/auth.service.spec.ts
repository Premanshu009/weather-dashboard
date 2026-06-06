import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('Router', ['navigate']);
    
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        { provide: Router, useValue: spy }
      ]
    });
    
    service = TestBed.inject(AuthService);
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    
    // Clean storage
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with isAuthenticated false if localStorage empty', () => {
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('should login successfully with valid email and password format', (done) => {
    service.login('test@example.com', 'password123').subscribe({
      next: (result) => {
        expect(result).toBeTrue();
        expect(service.isAuthenticated()).toBeTrue();
        expect(localStorage.getItem('weather_dashboard_auth')).toBe('true');
        done();
      },
      error: () => {
        fail('Should not throw error');
        done();
      }
    });
  });

  it('should fail login if email format is invalid', (done) => {
    service.login('invalidemail', 'password123').subscribe({
      next: () => {
        fail('Should throw error');
        done();
      },
      error: (err) => {
        expect(err.message).toContain('Invalid email or password format');
        expect(service.isAuthenticated()).toBeFalse();
        done();
      }
    });
  });

  it('should logout and clear localStorage state', () => {
    // Set initial logged in state
    localStorage.setItem('weather_dashboard_auth', 'true');
    // Re-create service to pick up storage
    const customService = new AuthService();
    expect(customService.isAuthenticated()).toBeTrue();

    customService.logout();
    expect(customService.isAuthenticated()).toBeFalse();
    expect(localStorage.getItem('weather_dashboard_auth')).toBeNull();
  });
});
