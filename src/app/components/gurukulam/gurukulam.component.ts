import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-gurukulam',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gurukulam.component.html',
  styleUrls: ['./gurukulam.component.scss']
})
export class GurukulamComponent implements AfterViewInit {
  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}
  ngAfterViewInit(): void {
    this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
  }
}
