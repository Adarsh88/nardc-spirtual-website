import {
  Component,
  OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild,
} from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-hero",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./hero.component.html",
  styleUrls: ["./hero.component.scss"],
})
export class HeroComponent {
  @ViewChild("particles") particlesRef!: ElementRef<HTMLDivElement>;

  particles = Array.from({ length: 18 }, (_, i) => ({
    size: Math.random() * 6 + 2,
    left: Math.random() * 100,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 10,
  }));

  scrollToNext(): void {
    document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" });
  }
}
