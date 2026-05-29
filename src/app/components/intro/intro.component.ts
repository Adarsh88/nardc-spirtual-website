import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.scss']
})
export class IntroComponent implements AfterViewInit {
  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}

  ngAfterViewInit(): void {
    this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
  }
}
