import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  navLinks = [
    { label: 'STM Overview', anchor: 'stm' },
    { label: 'Four Pillars', anchor: 'stm' },
    { label: 'Daily Practice', anchor: 'practice' },
    { label: 'Weekend Retreat', anchor: 'retreat' },
    { label: 'Gurukulam', anchor: 'gurukulam' }
  ];

  serviceLinks = [
    { label: 'Spiritual Counselling', anchor: 'counselling' },
    { label: 'Guided Meditation', anchor: 'practice' },
    { label: 'Aquaponics Consulting', anchor: 'mission' },
    { label: 'Guru Dakshina', anchor: 'donation' }
  ];

  connectLinks = [
    { label: 'Swamy VKN', href: '#' },
    { label: 'NARDC Research', href: '#' },
    { label: 'Advaita Ashramam', href: '#' },
    { label: 'Contact Us', href: '#' }
  ];

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
