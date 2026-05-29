import { Component, AfterViewInit, ElementRef, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { StoreDataService } from '../../data/store-data.service';
import { BtnComponent } from '../../shared/components/btn/btn.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { Product } from '../../shared/models/models';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [CommonModule, FormsModule, BtnComponent, NavbarComponent, FooterComponent],
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.scss']
})
export class StoreComponent implements AfterViewInit {
  activeCategory = signal('All');
  searchQuery = signal('');
  cartOpen = signal(false);
  cartItems = signal<Product[]>([]);
  wishlist = signal<number[]>([]);

  faqOpen = signal<number | null>(null);

  faqs = [
    { q: 'How are digital courses delivered?', a: 'All digital programmes are delivered via a private members portal. You receive access within 24 hours of enrolment.' },
    { q: 'Can I attend the retreat in person?', a: 'Yes — the 2-Day STM Weekend Retreat takes place at Nanniode Advaita Ashramam, Palakkad. Seats are limited. Book early.' },
    { q: 'What is the refund policy?', a: 'Digital products are non-refundable once accessed. Retreat passes may be transferred but not refunded within 7 days of the event.' },
    { q: 'Is spiritual counselling available online?', a: 'Yes — sessions with Swamy VKN are available via video call. Please send a DM to schedule your slot.' },
    { q: 'How do I pay?', a: 'We accept UPI / GPay (7907412603), bank transfer, and online card payments. Pay-As-You-Wish (dana) applies to counselling.' }
  ];

  get categories() { return this.storeData.categories; }
  get allProducts() { return this.storeData.products; }

  get filteredProducts(): Product[] {
    return this.allProducts.filter(p => {
      const catMatch = this.activeCategory() === 'All' || p.category === this.activeCategory();
      const q = this.searchQuery().toLowerCase();
      const searchMatch = !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }

  get featuredProducts(): Product[] {
    return this.allProducts.filter(p => p.featured);
  }

  get cartTotal(): string {
    const t = this.cartItems().reduce((s, p) => s + p.priceNum, 0);
    return t > 0 ? `₹${t.toLocaleString()}` : '₹0';
  }

  setCategory(cat: string): void { this.activeCategory.set(cat); }

  addToCart(p: Product): void {
    this.cartItems.update(items => [...items, p]);
    this.cartOpen.set(true);
  }

  removeFromCart(id: number): void {
    this.cartItems.update(items => items.filter(i => i.id !== id));
  }

  toggleWishlist(id: number): void {
    this.wishlist.update(list =>
      list.includes(id) ? list.filter(i => i !== id) : [...list, id]
    );
  }

  isWishlisted(id: number): boolean { return this.wishlist().includes(id); }

  toggleFaq(i: number): void {
    this.faqOpen.update(cur => cur === i ? null : i);
  }

  constructor(
    private el: ElementRef,
    private scrollReveal: ScrollRevealService,
    public storeData: StoreDataService
  ) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
    }, 100);
  }
}
