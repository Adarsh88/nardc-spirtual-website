import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-retreat',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './retreat.component.html',
  styleUrls: ['./retreat.component.scss']
})
export class RetreatComponent implements AfterViewInit {
  features = [
    'Nature immersion at BioHome2',
    'Guided meditation sessions',
    'Hands-on aquaponics learning',
    'Conscious living practices',
    'Personal self transformation work',
    'Yogaerobics & traditional medicine'
  ];

  visuals = [
    { icon: '🌊', tall: false },
    { icon: '🌿', tall: true },
    { icon: '🧘', tall: true }
  ];

  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}
  ngAfterViewInit(): void {
    this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
  }
}
