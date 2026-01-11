import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private readonly TOKEN_KEY = 'freecart_token';
    private readonly USER_KEY = 'freecart_user';

    private _isAuthenticated$ = new BehaviorSubject<boolean>(this.hasToken());

    constructor(private router: Router) {}

    login(email: string, password: string): Observable<boolean> {
        // This is a simple mock. Replace this with a real HTTP call to your backend.
        const success: boolean = !!(email && password && password.length >= 4);

        return of(success).pipe(
            delay(400), // simulate network
            tap((ok) => {
                if (ok) {
                    const fakeToken = btoa(JSON.stringify({ email, ts: Date.now() }));
                    localStorage.setItem(this.TOKEN_KEY, fakeToken);
                    localStorage.setItem(this.USER_KEY, JSON.stringify({ email }));
                    this._isAuthenticated$.next(true);
                }
            })
        );
    }

    logout() {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
        this._isAuthenticated$.next(false);
        this.router.navigate(['/auth/login']);
    }

    isAuthenticated(): Observable<boolean> {
        return this._isAuthenticated$.asObservable();
    }

    get token(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    get currentUser(): { email?: string } | null {
        const u = localStorage.getItem(this.USER_KEY);
        return u ? JSON.parse(u) : null;
    }

    private hasToken(): boolean {
        return !!localStorage.getItem(this.TOKEN_KEY);
    }
}
