import { Component } from '@angular/core';

// Angular survey single-page app (build variant 3)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Survey</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-survey-key-123';
  field = 'priority';
}
