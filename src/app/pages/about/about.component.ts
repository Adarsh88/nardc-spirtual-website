import { Component, AfterViewInit, ElementRef, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { BtnComponent } from '../../shared/components/btn/btn.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, BtnComponent, NavbarComponent, FooterComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements AfterViewInit {
  particles = Array.from({ length: 14 }, () => ({
    size: Math.random() * 5 + 2,
    left: Math.random() * 100,
    duration: Math.random() * 14 + 10,
    delay: Math.random() * 8
  }));

  roles = [
    { icon: '🏛️', title: 'Adhyaksha', org: 'Advaita Ashramam, Nanniode, Palakkad, Kerala' },
    { icon: '⚙️', title: 'Chief Technology Officer', org: 'NARDC Aquaponics Futurists (OPC) Pvt. Ltd.' },
    { icon: '🌐', title: 'Partner & Lead Agriculturist', org: 'The Venus Project' }
  ];

  timeline = [
    { year: '1988', side: 'left', title: 'The Journey Begins', desc: 'Began 36+ years of dedicated study into human suffering, consciousness, and the path to a values-based life.' },
    { year: '1990s', side: 'right', title: 'Indian Army Educational Corps', desc: 'Served as a soldier and Education Instructor in the Indian Army Educational Corps — discipline, service, and leadership at the highest level.' },
    { year: '2000s', side: 'left', title: 'Executive Leadership', desc: 'Strategic executive roles across India, Oman, and Bahrain — large-scale P&L responsibilities, building and transforming organisations.' },
    { year: '2011', side: 'right', title: 'NARDC Founded', desc: 'Established the Nanniode Aquaponics Research and Development Centre on 650 m² of prototype land in Palakkad, Kerala.' },
    { year: '2012', side: 'left', title: 'Yogaerobics Originated', desc: 'Developed Yogaerobics — the unique fusion of conscious yoga and aerobics — as a complete physical and energetic vitality practice.' },
    { year: '2015', side: 'right', title: 'Apoorva Vaidyam Co-developed', desc: 'Co-developed Apoorva Vaidyam Free Therapy, combining Prakruti Jeevanam (Natural Living) and Nattu Vaidyam (Traditional Medicine) as process-based spiritual therapy.' },
    { year: '2018', side: 'left', title: 'STM Movement Launched', desc: 'Launched the Self Transformation Movement — a four-pillar framework for integrated conscious living: food, health, nature, and self-mastery.' },
    { year: '2026', side: 'right', title: '15 Years of NARDC', desc: 'NARDC celebrates 15 years of pioneering aquaponics research, spiritual education, and the living proof that a different future is already possible.' }
  ];

  awards = [
    { icon: '🏆', title: 'Best Start-Up Award', org: 'NIRDPR — National Institute of Rural Development and Panchayati Raj', year: '2014' },
    { icon: '🥇', title: 'Gold Award', org: 'UNICEF on World Science Day', year: '2016' },
    { icon: '🌿', title: 'Father of Indian Aquaponics', org: 'Recognised for 15+ years of aquaponics innovation and research in India', year: 'Legacy' },
    { icon: '📖', title: 'Originator of IAS', org: 'Integrated Aquaponics Systems — a scalable model for food security and ecosystem restoration', year: 'Innovation' }
  ];

  innovations = [
    { icon: '🌊', title: 'Integrated Aquaponics Systems (IAS)', desc: 'A scalable closed-loop model combining fish cultivation with crop production, requiring 90% less water than conventional farming.' },
    { icon: '🧘', title: 'Yogaerobics', desc: 'A fusion of conscious yoga and aerobics created for complete physical vitality, energetic balance, and mental clarity.' },
    { icon: '💊', title: 'Apoorva Vaidyam Free Therapy', desc: 'Process-based spiritual therapy integrating Natural Living, Traditional Medicine, and inner healing practices.' },
    { icon: '🔄', title: 'Self Transformation Movement', desc: 'A four-pillar framework for integrated conscious living that has guided hundreds of individuals toward sovereignty and self-mastery.' }
  ];

  philosophy = [
    '"Change yourself first. Everything else follows."',
    '"Food. Health. Spirituality. Future."',
    '"Master your self. Shape the world."',
    '"The solution to the outer crisis is always an inner revolution."'
  ];

  constructor(private el: ElementRef, private scrollReveal: ScrollRevealService) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
    }, 100);
  }
}
