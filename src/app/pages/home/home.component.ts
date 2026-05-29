import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { IntroComponent } from '../../components/intro/intro.component';
import { WhoComponent } from '../../components/who/who.component';
import { MissionComponent } from '../../components/mission/mission.component';
import { StmComponent } from '../../components/stm/stm.component';
import { PracticeComponent } from '../../components/practice/practice.component';
import { CounsellingComponent } from '../../components/counselling/counselling.component';
import { RetreatComponent } from '../../components/retreat/retreat.component';
import { GurukulamComponent } from '../../components/gurukulam/gurukulam.component';
import { DonationComponent } from '../../components/donation/donation.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent, HeroComponent, IntroComponent, WhoComponent,
    MissionComponent, StmComponent, PracticeComponent, CounsellingComponent,
    RetreatComponent, GurukulamComponent, DonationComponent,
    TestimonialsComponent, FooterComponent
  ],
  template: `
    <app-navbar></app-navbar>
    <main>
      <app-hero></app-hero>
      <app-intro></app-intro>
      <app-who></app-who>
      <app-mission></app-mission>
      <app-stm></app-stm>
      <app-practice></app-practice>
      <app-counselling></app-counselling>
      <app-retreat></app-retreat>
      <app-gurukulam></app-gurukulam>
      <app-donation></app-donation>
      <app-testimonials></app-testimonials>
    </main>
    <app-footer></app-footer>
  `
})
export class HomeComponent {}
