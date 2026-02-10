import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { User } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const storageKey = 'cats-app-user';

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should start unauthenticated when there is no user', () => {
    expect(service.isAuthenticated).toBeFalse();
    expect(service.getCurrentUser()).toBeNull();
  });

  it('should login and persist user', () => {
    const mockUser: User = {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
    };

    service.login('test@example.com', '123456').subscribe((user) => {
      expect(user).toEqual(mockUser);
      expect(service.isAuthenticated).toBeTrue();
      expect(service.getCurrentUser()).toEqual(mockUser);

      const stored = localStorage.getItem(storageKey);
      expect(stored).toBeTruthy();
      if (stored) {
        expect(JSON.parse(stored)).toEqual(mockUser);
      }
    });

    const req = httpMock.expectOne('http://localhost:3000/api/login');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('email')).toBe('test@example.com');
    expect(req.request.params.get('password')).toBe('123456');
    req.flush(mockUser);
  });

  it('should register and persist user', () => {
    const mockUser: User = {
      id: '2',
      name: 'New User',
      email: 'new@example.com',
    };

    service
      .register('New User', 'new@example.com', '123456')
      .subscribe((user) => {
        expect(user).toEqual(mockUser);
        expect(service.isAuthenticated).toBeTrue();
        expect(service.getCurrentUser()).toEqual(mockUser);
      });

    const req = httpMock.expectOne('http://localhost:3000/api/register');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('name')).toBe('New User');
    expect(req.request.params.get('email')).toBe('new@example.com');
    expect(req.request.params.get('password')).toBe('123456');
    req.flush(mockUser);
  });

  it('should logout and clear user from storage', () => {
    const mockUser: User = {
      id: '3',
      name: 'User',
      email: 'user@example.com',
    };

    service.login('user@example.com', '123456').subscribe();

    const req = httpMock.expectOne('http://localhost:3000/api/login');
    req.flush(mockUser);

    expect(service.isAuthenticated).toBeTrue();

    service.logout();

    expect(service.isAuthenticated).toBeFalse();
    expect(service.getCurrentUser()).toBeNull();
    expect(localStorage.getItem(storageKey)).toBeNull();
  });
});
