import { Injectable } from '@angular/core';
import { BlogPost } from '../shared/models/models';

@Injectable({ providedIn: 'root' })
export class BlogDataService {
  readonly posts: BlogPost[] = [
    {
      id: 1, featured: true,
      title: 'Why Self Mastery Comes Before Social Change',
      excerpt: 'Every revolution in society begins with an inner revolution. Swamy VKN unpacks why the most important transformation is always the one within.',
      category: 'Self Transformation', readTime: 8, date: 'May 12, 2026', icon: '🧘', tag: 'Featured'
    },
    {
      id: 2,
      title: 'The Future of Food Through Aquaponics',
      excerpt: 'How integrated aquaponics systems can end food insecurity while regenerating ecosystems — and why the future of farming is vertical and circular.',
      category: 'Aquaponics', readTime: 6, date: 'May 5, 2026', icon: '🌊'
    },
    {
      id: 3,
      title: 'Meditation and Neuroplasticity',
      excerpt: 'Modern neuroscience is confirming what ancient seers always knew. Daily meditation literally rewires the brain for calm, clarity, and compassion.',
      category: 'Meditation', readTime: 5, date: 'Apr 28, 2026', icon: '🧠'
    },
    {
      id: 4,
      title: 'Living With Less, Living With Awareness',
      excerpt: 'Conscious minimalism is not about deprivation — it is about directing your life-energy toward what truly matters.',
      category: 'Conscious Living', readTime: 4, date: 'Apr 20, 2026', icon: '🍃'
    },
    {
      id: 5,
      title: 'Designing the Conscious Human',
      excerpt: 'What would a fully integrated human being look like? One who grows their food, heals their body, stills their mind, and serves their community.',
      category: 'Future Civilization', readTime: 9, date: 'Apr 14, 2026', icon: '✨'
    },
    {
      id: 6,
      title: 'Ancient Wisdom Through Scientific Inquiry',
      excerpt: 'The Upanishads, studied through the lens of modern physics and psychology, reveal an extraordinary convergence of inner and outer science.',
      category: 'Spiritual Science', readTime: 7, date: 'Apr 7, 2026', icon: '📿'
    },
    {
      id: 7,
      title: 'Yogaerobics: Movement as Medicine',
      excerpt: 'A deep dive into the practice Swamy VKN developed at NARDC — the fusion of yoga and aerobics that transforms physical and energetic vitality.',
      category: 'Yogaerobics', readTime: 5, date: 'Mar 30, 2026', icon: '🌀'
    },
    {
      id: 8,
      title: 'Poison-Free Food: Why It Changes Everything',
      excerpt: 'Chemical-free aquaponics produce is not a luxury — it is the baseline of human dignity. A manifesto for a poison-free food future.',
      category: 'Natural Living', readTime: 6, date: 'Mar 22, 2026', icon: '🌱'
    },
    {
      id: 9,
      title: 'Gurukulam: Education for Complete Humans',
      excerpt: 'The modern school system was designed for factory workers. The Gurukulam at Narayana Home School is designed for sovereign human beings.',
      category: 'Gurukulam Education', readTime: 7, date: 'Mar 15, 2026', icon: '📚'
    },
    {
      id: 10,
      title: 'The Weekly Practice That Changes Your Life',
      excerpt: 'Thirty minutes of daily meditation, one hour of Yogaerobics, and listening to one spiritual text per day. Simple. Profound. Life-changing.',
      category: 'Self Transformation', readTime: 4, date: 'Mar 8, 2026', icon: '🕐'
    },
    {
      id: 11,
      title: 'Fish, Vegetables, and Symbiosis',
      excerpt: 'Inside the NARDC prototype: how fish and plants create a self-sustaining ecosystem that produces 10x the yield on 10% of the water.',
      category: 'Sustainable Farming', readTime: 6, date: 'Mar 1, 2026', icon: '🐟'
    },
    {
      id: 12,
      title: 'Sravanam, Mananam, Nidhidhyaasanam',
      excerpt: 'The three-step Vedantic path to self-realization — hearing, reflecting, and meditating — made practical for the modern seeker.',
      category: 'Spiritual Science', readTime: 8, date: 'Feb 22, 2026', icon: '🕉️'
    }
  ];

  readonly categories = [
    'All', 'Self Transformation', 'Aquaponics', 'Conscious Living',
    'Meditation', 'Spiritual Science', 'Yogaerobics',
    'Natural Living', 'Future Civilization', 'Gurukulam Education', 'Sustainable Farming'
  ];
}
