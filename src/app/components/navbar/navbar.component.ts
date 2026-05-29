import {
  Component,
  HostListener,
  computed,
  inject,
  signal,
} from "@angular/core";

import { CommonModule } from "@angular/common";

import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  NavigationEnd,
} from "@angular/router";

import { filter } from "rxjs/operators";

import { FormsModule } from "@angular/forms";
import { AuthService } from "src/app/auth.service";

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    RouterModule,
    FormsModule,
  ],
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.scss"],
})
export class NavbarComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  isScrolled = signal(false);
  menuOpen = signal(false);

  showAdminModal = signal(false);
  adminPassword = signal("");
  passwordError = signal("");

  isAdmin = computed(() => this.auth.isAdmin());

  private ADMIN_PASSWORD = "nardc123@";

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });

        this.closeMenu();
      });
  }

  @HostListener("window:scroll")
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 60);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    this.closeMenu();
  }

  openAdminModal(): void {
    this.showAdminModal.set(true);
    this.passwordError.set("");
    this.adminPassword.set("");
  }

  closeAdminModal(): void {
    this.showAdminModal.set(false);
  }

  updatePassword(value: string): void {
    this.adminPassword.set(value);
  }

  submitAdminLogin(): void {
    if (this.adminPassword() === this.ADMIN_PASSWORD) {
      this.auth.loginAsAdmin();
      this.closeAdminModal();

      this.router.navigateByUrl("/admin");
    } else {
      this.passwordError.set("Invalid admin password");
    }
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl("/");
  }
}
