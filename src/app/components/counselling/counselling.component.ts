import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-counselling',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counselling.component.html',
  styleUrls: ['./counselling.component.scss']
})
export class CounsellingComponent implements AfterViewInit {
  rules = [
    'Please notify your available free time for spiritual counseling as a private message or DM.',
    'First come, first served — the first to book counseling receives the first slot.',
    'One slot per person only. Please respect this.',
    'Be punctual. Time is precious. Timeliness ensures a calm and focused atmosphere.',
    'Spiritual counselling takes place in half-hour slots.',
    'Complete the 10-day STM short course consistently without long gaps.',
    'Join daily guided mindful meditation sessions.',
    'Regularly listen to scientific analysis of spiritual texts.',
    'Available between 10 am and 10 pm on an as-needed basis.'
  ];

  prerequisites = [
    'Complete 10-Day STM Course',
    'Daily Meditation Practice',
    'Study of Spiritual Texts'
  ];

  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}
  ngAfterViewInit(): void {
    this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
  }
}
