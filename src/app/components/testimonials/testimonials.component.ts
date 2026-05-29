import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent implements AfterViewInit {
  testimonials = [
    {
      stars: '★★★★★',
      text: 'The daily meditation practice with Swamy VKN completely shifted how I experience stress and life. I feel more present, clear, and alive than I have in decades.',
      author: 'Meditation Practitioner · Kerala'
    },
    {
      stars: '★★★★★',
      text: 'Growing my own food felt impossible before NARDC. The STM course showed me that aquaponics is simple, beautiful, and profoundly empowering for any family.',
      author: 'Home Farmer · Palakkad'
    },
    {
      stars: '★★★★★',
      text: 'The 2-day retreat changed everything. Nature, silence, wisdom — it reminded me who I am beneath all the noise of daily life. I return to this every time I drift.',
      author: 'Retreat Participant · Coimbatore'
    }
  ];

  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}
  ngAfterViewInit(): void {
    this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
  }
}
