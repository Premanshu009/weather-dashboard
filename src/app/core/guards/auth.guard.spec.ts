import { TestBed } from '@angular/core/testing';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { authGuard, loginGuard } from './auth.guard';
import { AuthService } from '../services/auth.service';

describe('AuthGuards', () => {
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    authServiceSpy = jasmine.createSpyObj('AuthService', [], {
      isAuthenticated: () => false
    });
    routerSpy = jasmine.createSpyObj('Router', ['createUrlTree', 'navigate']);

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    });
  });

  describe('authGuard', () => {
    it('should redirect unauthorized users to login url tree', () => {
      const dummyUrlTree = {} as UrlTree;
      routerSpy.createUrlTree.and.returnValue(dummyUrlTree);

      const route = {} as ActivatedRouteSnapshot;
      const state = {} as RouterStateSnapshot;

      // Executing guard function directly inside injection context
      const result = TestBed.runInInjectionContext(() => authGuard(route, state));

      expect(result).toBe(dummyUrlTree);
      expect(routerSpy.createUrlTree).toHaveBeenCalledWith(['/login']);
    });

    it('should allow authorized users to proceed', () => {
      // Set mock signal getter to return true
      Object.defineProperty(authServiceSpy, 'isAuthenticated', {
        get: () => () => true
      });

      const route = {} as ActivatedRouteSnapshot;
      const state = {} as RouterStateSnapshot;

      const result = TestBed.runInInjectionContext(() => authGuard(route, state));

      expect(result).toBeTrue();
    });
  });

  describe('loginGuard', () => {
    it('should allow unauthenticated users to access login page', () => {
      const route = {} as ActivatedRouteSnapshot;
      const state = {} as RouterStateSnapshot;

      const result = TestBed.runInInjectionContext(() => loginGuard(route, state));

      expect(result).toBeTrue();
    });

    it('should redirect authenticated users to dashboard', () => {
      Object.defineProperty(authServiceSpy, 'isAuthenticated', {
        get: () => () => true
      });
      const dummyUrlTree = {} as UrlTree;
      routerSpy.createUrlTree.and.returnValue(dummyUrlTree);

      const route = {} as ActivatedRouteSnapshot;
      const state = {} as RouterStateSnapshot;

      const result = TestBed.runInInjectionContext(() => loginGuard(route, state));

      expect(result).toBe(dummyUrlTree);
      expect(routerSpy.createUrlTree).toHaveBeenCalledWith(['/dashboard']);
    });
  });
});
