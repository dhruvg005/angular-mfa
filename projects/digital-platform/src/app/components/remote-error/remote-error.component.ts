import { Component } from '@angular/core';

@Component({
  selector: 'app-remote-error',
  standalone: true,
  template: `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:60vh;gap:16px;">
      <h2 style="color:#dc2626;">Failed to load module</h2>
      <p style="color:#6b7280;">The remote application could not be reached. Please try again.</p>
      <button
        style="padding:8px 20px;background:#2563eb;color:#fff;border:none;border-radius:4px;cursor:pointer;"
        (click)="reload()">
        Retry
      </button>
    </div>
  `,
})
export class RemoteErrorComponent {
  reload() {
    window.location.reload();
  }
}
