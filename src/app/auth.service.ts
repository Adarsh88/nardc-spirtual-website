import { Injectable, signal, computed } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private roleSignal = signal<string | null>(localStorage.getItem("role"));

  role = computed(() => this.roleSignal());

  loginAsAdmin(): void {
    localStorage.setItem("role", "admin");
    this.roleSignal.set("admin");
  }

  logout(): void {
    localStorage.removeItem("role");
    this.roleSignal.set(null);
  }

  isAdmin(): boolean {
    return this.roleSignal() === "admin";
  }
}
