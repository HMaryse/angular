import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-alert',
  imports: [],
  template: `
    <div class="alert alert-info text-center">
      <i class="bi bi-info-circle me-2"></i>
      <strong>{{message}}</strong>
    </div>`,
    styles:[`
      `]
,
})
export class AlertComponent {
  @Input({required:true}) message: string = "";
  @Input() type: 'info'| 'success' | 'warning' | 'danger' = 'info';
}
