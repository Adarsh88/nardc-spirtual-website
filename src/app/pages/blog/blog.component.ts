import { Component, AfterViewInit, ElementRef, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { BlogDataService } from '../../data/blog-data.service';
import { BtnComponent } from '../../shared/components/btn/btn.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { BlogPost } from '../../shared/models/models';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule, BtnComponent, NavbarComponent, FooterComponent],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements AfterViewInit {
  activeCategory = signal('All');
  searchQuery    = signal('');
  currentPage    = signal(1);
  postsPerPage   = 6;

  get categories()  { return this.blogData.categories; }
  get allPosts()    { return this.blogData.posts; }

  get featuredPost(): BlogPost | undefined {
    return this.allPosts.find(p => p.featured);
  }

  get filteredPosts(): BlogPost[] {
    return this.allPosts
      .filter(p => !p.featured)
      .filter(p => {
        const catOk  = this.activeCategory() === 'All' || p.category === this.activeCategory();
        const q      = this.searchQuery().toLowerCase();
        const searchOk = !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
        return catOk && searchOk;
      });
  }

  get paginatedPosts(): BlogPost[] {
    const start = (this.currentPage() - 1) * this.postsPerPage;
    return this.filteredPosts.slice(start, start + this.postsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredPosts.length / this.postsPerPage);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get popularTopics(): string[] {
    return ['Self Mastery', 'Aquaponics', 'Meditation', 'Conscious Living',
            'Yogaerobics', 'Spiritual Science', 'Natural Living'];
  }

  setCategory(cat: string): void {
    this.activeCategory.set(cat);
    this.currentPage.set(1);
  }

  setPage(p: number): void { this.currentPage.set(p); }

  onSearch(val: string): void {
    this.searchQuery.set(val);
    this.currentPage.set(1);
  }

  constructor(
    private el: ElementRef,
    private scrollReveal: ScrollRevealService,
    public blogData: BlogDataService
  ) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.scrollReveal.observe(this.el.nativeElement.querySelectorAll('.reveal'));
    }, 100);
  }
}
