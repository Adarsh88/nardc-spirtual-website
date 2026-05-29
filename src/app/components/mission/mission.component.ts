import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-mission',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mission.component.html',
  styleUrls: ['./mission.component.scss']
})
export class MissionComponent implements AfterViewInit {
  cards = [
    { icon: '🌾', title: 'Food Security', desc: 'Ensuring every family can grow nutritious food year-round with minimal resources.' },
    { icon: '♻️', title: 'Sustainability', desc: 'Closed-loop systems that heal the earth while feeding communities.' },
    { icon: '🌿', title: 'Ecosystem Health', desc: 'Restoring biodiversity through regenerative aquaponics and natural farming.' },
    { icon: '🤝', title: 'Poverty Reduction', desc: 'Empowering farmers and communities toward economic independence and dignity.' }
  ];

  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}
  ngAfterViewInit(): void {
    this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
  }
}
