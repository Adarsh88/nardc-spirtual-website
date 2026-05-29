import { Component, signal, computed, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from "@angular/forms";
import { AdminStoreService } from "../../services/admin-store.service";
import { Product } from "../../shared/models/models";

type AdminView = "dashboard" | "products" | "add" | "edit";

@Component({
  selector: "app-admin",
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: "./admin.component.html",
  styleUrls: ["./admin.component.scss"],
})
export class AdminComponent implements OnInit {
  view = signal<AdminView>("dashboard");
  editingId = signal<number | null>(null);
  searchQuery = signal("");
  filterCategory = signal("All");
  deleteConfirm = signal<number | null>(null);
  sidebarOpen = signal(true);
  toastMsg = signal("");
  toastType = signal<"success" | "error">("success");

  productForm!: FormGroup;

  readonly categories = this.adminStore.categories;
  readonly icons = this.adminStore.icons;

  get products() {
    return this.adminStore.products();
  }

  get filteredProducts(): Product[] {
    return this.products.filter((p) => {
      const catOk =
        this.filterCategory() === "All" || p.category === this.filterCategory();
      const q = this.searchQuery().toLowerCase();
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }

  get stats() {
    const all = this.products;
    return {
      total: all.length,
      featured: all.filter((p) => p.featured).length,
      popular: all.filter((p) => p.popular).length,
      revenue: all.reduce((s, p) => s + p.priceNum, 0),
    };
  }

  get viewTitle(): string {
    const map: Record<AdminView, string> = {
      dashboard: "Dashboard",
      products: "All Products",
      add: "Add New Product",
      edit: "Edit Product",
    };
    return map[this.view()];
  }

  constructor(
    private fb: FormBuilder,
    public adminStore: AdminStoreService,
  ) {}

  ngOnInit(): void {
    this.buildForm();
  }

  buildForm(product?: Product): void {
    this.productForm = this.fb.group({
      title: [
        product?.title || "",
        [Validators.required, Validators.minLength(3)],
      ],
      desc: [
        product?.desc || "",
        [Validators.required, Validators.minLength(10)],
      ],
      price: [product?.price || "", Validators.required],
      priceNum: [
        product?.priceNum ?? 0,
        [Validators.required, Validators.min(0)],
      ],
      category: [product?.category || this.categories[0], Validators.required],
      icon: [product?.icon || "🌿"],
      badge: [product?.badge || ""],
      featured: [product?.featured ?? false],
      popular: [product?.popular ?? false],
    });
  }

  navigateTo(v: AdminView): void {
    this.view.set(v);
  }

  startAdd(): void {
    this.buildForm();
    this.editingId.set(null);
    this.view.set("add");
  }

  startEdit(p: Product): void {
    this.buildForm(p);
    this.editingId.set(p.id);
    this.view.set("edit");
  }

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  submitForm(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }
    const val = this.productForm.value;
    if (this.view() === "add") {
      this.adminStore.add(val);
      this.toast("Product added successfully!", "success");
    } else {
      this.adminStore.update(this.editingId()!, val);
      this.toast("Product updated successfully!", "success");
    }
    this.view.set("products");
  }

  cancelForm(): void {
    this.view.set("products");
  }

  confirmDelete(id: number): void {
    this.deleteConfirm.set(id);
  }

  executeDelete(): void {
    const id = this.deleteConfirm();
    if (id !== null) {
      this.adminStore.delete(id);
      this.deleteConfirm.set(null);
      this.toast("Product deleted.", "success");
    }
  }

  cancelDelete(): void {
    this.deleteConfirm.set(null);
  }

  toggleFeatured(id: number): void {
    this.adminStore.toggleFeatured(id);
  }
  togglePopular(id: number): void {
    this.adminStore.togglePopular(id);
  }

  private toast(msg: string, type: "success" | "error"): void {
    this.toastMsg.set(msg);
    this.toastType.set(type);
    setTimeout(() => this.toastMsg.set(""), 3000);
  }

  hasError(field: string): boolean {
    const c = this.productForm.get(field);
    return !!(c && c.invalid && c.touched);
  }

  trackById(_: number, p: Product): number {
    return p.id;
  }
}
