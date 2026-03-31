import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `
    <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#f9fafb;">
      <div style="padding:40px;background:#fff;border:1px solid #e5e7eb;border-radius:8px;text-align:center;min-width:300px;">
        <h2 style="margin-bottom:24px;color:#111827;">Sign In</h2>
        <p style="color:#6b7280;margin-bottom:24px;font-size:14px;">Demo authentication — click to continue</p>
        <button
          style="width:100%;padding:10px;background:#2563eb;color:#fff;border:none;border-radius:4px;font-size:15px;cursor:pointer;"
          (click)="login()">
          Sign In
        </button>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private router = inject(Router);

  login() {
    localStorage.setItem('auth_token', 'demo-token');
    this.router.navigate(['/shipments']);
  }
}
