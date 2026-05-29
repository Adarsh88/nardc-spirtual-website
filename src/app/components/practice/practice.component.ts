import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-practice',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './practice.component.html',
  styleUrls: ['./practice.component.scss']
})
export class PracticeComponent implements AfterViewInit {
  items = [
    { icon: '🧘', title: 'Daily Guided Meditation', desc: 'Morning and evening sessions of guided mindful meditation to cultivate stillness, clarity, and inner spaciousness.' },
    { icon: '💬', title: 'Spiritual Counselling', desc: 'One-to-one sessions with Swamy VKN for personalized guidance on your inner journey and life path.' },
    { icon: '📖', title: 'Scientific Analysis of Spiritual Texts', desc: 'Regular listening and study of ancient wisdom traditions through a modern scientific lens — making the timeless relevant.' },
    { icon: '🌀', title: 'Conscious Yoga', desc: 'Yogaerobics — the unique fusion of yoga and aerobics developed at NARDC for complete physical and energetic vitality.' },
    { icon: '🌱', title: 'Mental Well-being', desc: 'Holistic mental health practices including nature immersion, conscious breathing, and community belonging.' }
  ];

  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}
  ngAfterViewInit(): void {
    this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
  }
}
