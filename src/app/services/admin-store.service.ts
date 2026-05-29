import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../shared/models/models';

@Injectable({ providedIn: 'root' })
export class AdminStoreService {
  private _products = signal<Product[]>([
    { id:1,  featured:true,  title:'10-Day STM Foundation Course',        desc:'The complete Self Transformation Movement starter programme. Guided daily practices, spiritual text study, and mindful meditation.',           price:'₹2,500',  priceNum:2500,  category:'STM Courses',        icon:'🌿', badge:'Best Seller', popular:true  },
    { id:2,  featured:false, title:'Aquaponics Starter Training',          desc:'Build your own integrated aquaponics system from scratch. Video modules, live Q&A, and system design templates.',                              price:'₹4,500',  priceNum:4500,  category:'Aquaponics Training', icon:'🌊', badge:'New'                       },
    { id:3,  featured:false, title:'21-Day Guided Meditation Programme',   desc:'Daily guided sessions with Swamy VKN. Sravanam, Mananam, and Nidhidhyaasanam practices for deep inner stillness.',                           price:'₹1,800',  priceNum:1800,  category:'Meditation',          icon:'🧘', badge:'Popular',      popular:true  },
    { id:4,  featured:false, title:'Yogaerobics 30-Day Programme',         desc:'The complete Yogaerobics practice system — conscious yoga fused with aerobics for complete physical and energetic vitality.',                   price:'₹2,200',  priceNum:2200,  category:'Yogaerobics',         icon:'🌀'                                   },
    { id:5,  featured:true,  title:'2-Day STM Weekend Retreat Pass',       desc:'Full immersive retreat at Nanniode. Nature, silence, aquaponics, meditation, and personal transformation work with Swamy VKN.',                 price:'₹8,500',  priceNum:8500,  category:'Retreat',             icon:'🏡', badge:'Limited Seats'              },
    { id:6,  featured:false, title:'Spiritual Counselling Session',        desc:'One private 30-minute session with Swamy VKN. Personal guidance on your inner journey. By appointment only.',                                   price:'Dana',    priceNum:0,     category:'Counselling',         icon:'💬', badge:'By Donation'               },
    { id:7,  featured:false, title:'Natural Living Workshop',              desc:'A full-day workshop on Apoorva Vaidyam free therapy — natural living, traditional medicine, and process-based spiritual healing.',                price:'₹1,500',  priceNum:1500,  category:'Workshops',           icon:'🌾'                                   },
    { id:8,  featured:false, title:'Spiritual Texts Digital Study Pack',   desc:'Scientific analysis of the Upanishads, Bhagavad Gita, and Advaita texts. Audio lectures, study notes, and guided reflection prompts.',          price:'₹999',    priceNum:999,   category:'Spiritual Study',     icon:'📿', popular:true                          },
    { id:9,  featured:false, title:'Aquaponics Home System Design Kit',    desc:'Complete blueprints, material lists, and step-by-step guides to build a 10 m² home aquaponics system. Includes fish and crop selection guide.', price:'₹3,200',  priceNum:3200,  category:'Aquaponics Training', icon:'🐟'                                   },
    { id:10, featured:false, title:'Gurukulam Orientation Programme',      desc:'Introduction to personalised Gurukulam education for families. Covers home-school methodology, age-appropriate curriculum, and conscious values.',price:'₹500',    priceNum:500,   category:'Gurukulam',           icon:'📚'                                   }
  ]);

  private _nextId = signal(11);

  readonly products = computed(() => this._products());
  readonly categories = [
    'STM Courses','Aquaponics Training','Meditation','Yogaerobics',
    'Retreat','Counselling','Workshops','Spiritual Study','Gurukulam'
  ];
  readonly icons = ['🌿','🌊','🧘','🌀','🏡','💬','🌾','📿','🐟','📚','🕉️','🌱','✨','🔥','🌺','🦋'];

  add(product: Omit<Product, 'id'>): void {
    const id = this._nextId();
    this._products.update(list => [...list, { ...product, id }]);
    this._nextId.update(n => n + 1);
  }

  update(id: number, changes: Partial<Product>): void {
    this._products.update(list =>
      list.map(p => p.id === id ? { ...p, ...changes } : p)
    );
  }

  delete(id: number): void {
    this._products.update(list => list.filter(p => p.id !== id));
  }

  getById(id: number): Product | undefined {
    return this._products().find(p => p.id === id);
  }

  toggleFeatured(id: number): void {
    this._products.update(list =>
      list.map(p => p.id === id ? { ...p, featured: !p.featured } : p)
    );
  }

  togglePopular(id: number): void {
    this._products.update(list =>
      list.map(p => p.id === id ? { ...p, popular: !p.popular } : p)
    );
  }
}
