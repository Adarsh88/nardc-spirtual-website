import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-who',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './who.component.html',
  styleUrls: ['./who.component.scss']
})
export class WhoComponent implements AfterViewInit {
  highlights = [
    'BioHome2 — Future Living Prototype',
    'Sustainable Future Living',
    'Poison-Free Food Production',
    'Yogaerobics Practice',
    'Spirituality for Love and Peace',
    'Conscious Living & Self Mastery',
    'Nanniode Advaita Ashramam'
  ];

  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}
  ngAfterViewInit(): void {
    this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
  }
}
