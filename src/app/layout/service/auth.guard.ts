import { Injectable } from '@angular/core';
import { CanActivate, CanActivateChild, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from '../../pages/auth/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate, CanActivateChild {
    constructor(private auth: AuthService, private router: Router) {}

    canActivate(): Observable<boolean | UrlTree> {
        return this.auth.isAuthenticated().pipe(
            map((ok) => (ok ? true : this.router.parseUrl('/auth/login')))
        );
    }

    canActivateChild(): Observable<boolean | UrlTree> {
        return this.canActivate();
    }
}
