import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section [id]="sectionId" [class]="'nardc-section nardc-section--' + theme">
      <div class="container">
        <ng-content></ng-content>
      </div>
    </section>
  `,
  styles: [`
    .nardc-section { padding: 8rem 0; }
    .nardc-section--beige { background: var(--beige); }
    .nardc-section--white { background: #fff; }
    .nardc-section--dark {
      background: linear-gradient(160deg, #0f2219 0%, #1f3d35 60%, #162e27 100%);
    }
    .nardc-section--forest { background: var(--forest); }
    .nardc-section--beige-dark { background: #ede9e0; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 3rem; }
    @media (max-width: 900px) {
      .nardc-section { padding: 5rem 0; }
      .container { padding: 0 1.5rem; }
    }
  `]
})
export class SectionWrapperComponent {
  @Input() sectionId = '';
  @Input() theme: 'beige' | 'white' | 'dark' | 'forest' | 'beige-dark' = 'beige';
}
