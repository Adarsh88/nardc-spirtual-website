import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-btn',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a [href]="href" [class]="'btn btn--' + variant + (block ? ' btn--block' : '')" (click)="href === '#' && $event.preventDefault()">
      <ng-content></ng-content>
    </a>
  `,
  styles: [`
    .btn {
      display: inline-flex; align-items: center; gap: 0.5rem;
      padding: 0.9rem 2.2rem; font-size: 0.7rem; font-weight: 500;
      letter-spacing: 0.2em; text-transform: uppercase; text-decoration: none;
      border: none; cursor: pointer; border-radius: 2px; transition: all 0.3s;
    }
    .btn--primary { background: var(--gold); color: #fff; }
    .btn--primary:hover { background: var(--gold-light); transform: translateY(-2px); }
    .btn--outline-dark {
      background: transparent; color: var(--forest);
      border: 1px solid var(--forest);
    }
    .btn--outline-dark:hover { background: var(--forest); color: #fff; }
    .btn--outline-light {
      background: transparent; color: rgba(255,255,255,0.8);
      border: 1px solid rgba(255,255,255,0.35);
    }
    .btn--outline-light:hover { border-color: var(--gold); color: var(--gold); }
    .btn--gold-outline {
      background: transparent; color: var(--gold);
      border: 1px solid var(--gold);
    }
    .btn--gold-outline:hover { background: var(--gold); color: #fff; }
    .btn--block { display: flex; justify-content: center; width: 100%; }
  `]
})
export class BtnComponent {
  @Input() href = '#';
  @Input() variant: 'primary' | 'outline-dark' | 'outline-light' | 'gold-outline' = 'primary';
  @Input() block = false;
}
