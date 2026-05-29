import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';

@Component({
  selector: 'app-stm',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stm.component.html',
  styleUrls: ['./stm.component.scss']
})
export class StmComponent implements AfterViewInit {
  pillars = [
    {
      num: '01',
      title: 'Grow Your Own Food',
      desc: 'Cultivate food for your self, your family, your community, and the market. Move from consumer to creator — from dependence to sovereignty over your nourishment.'
    },
    {
      num: '02',
      title: 'Run Your Own Farm',
      desc: 'Learn integrated aquaponics systems including fish, vegetables, fruits, goats, chickens, quails, rabbits, and comprehensive sustainable farming practices.'
    },
    {
      num: '03',
      title: 'Be Your Own Doctor',
      desc: 'Natural Living, Traditional Medicine, Yogaerobics, Conscious Yoga, and Guided Mindful Meditation — your body is your first home; learn to care for it wisely.'
    },
    {
      num: '04',
      title: 'Be the Master of Self',
      desc: 'Learn Sravanam, Mananam, Nidhidhyaasanam — the ancient methods for self-realization — at Nanniode Advaita Ashramam, guided by Swamy VKN.'
    }
  ];

  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}
  ngAfterViewInit(): void {
    this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
  }
}
