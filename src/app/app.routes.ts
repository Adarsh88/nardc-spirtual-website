import { Routes } from "@angular/router";
import { adminGuard } from "src/guards/admin.guard";

export const routes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./pages/home/home.component").then((m) => m.HomeComponent),
  },
  {
    path: "about",
    loadComponent: () =>
      import("./pages/about/about.component").then((m) => m.AboutComponent),
  },
  {
    path: "store",
    loadComponent: () =>
      import("./pages/store/store.component").then((m) => m.StoreComponent),
  },
  {
    path: "blog",
    loadComponent: () =>
      import("./pages/blog/blog.component").then((m) => m.BlogComponent),
  },
  {
    path: "admin",
    canActivate: [adminGuard],
    loadComponent: () =>
      import("./pages/admin/admin.component").then((m) => m.AdminComponent),
  },
  {
    path: "**",
    redirectTo: "",
  },
];
