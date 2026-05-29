# NARDC Angular Website
**Angular 17 · Standalone Components · Signals · Lazy Loading · SCSS**

Premium spiritual-futuristic website for NARDC & the Self Transformation Movement by Swamy VKN.

---

## 🚀 Quick Start

```bash
npm install
npm start        # → http://localhost:4200
npm run build:prod
```

---

## 📄 Pages & Routes

| Route    | Page              | Description                                     |
|----------|-------------------|-------------------------------------------------|
| `/`      | Home              | Full landing page with all 12 sections          |
| `/about` | About Swamy VKN   | Biography, timeline, awards, philosophy         |
| `/store` | Conscious Store   | Product catalogue with cart, filters, FAQ       |
| `/blog`  | Spiritual Journal | 12+ articles, categories, author spotlight      |
| `/admin` | Admin Panel       | Full CRUD for store products (add/edit/delete)  |

---

## 🛒 Admin Panel Features (`/admin`)

- **Dashboard** — stats (total, featured, popular, value), recent products, quick actions
- **Products Table** — search, filter by category, toggle featured/popular inline
- **Add Product** — full form with live preview, icon picker, toggle switches, validation
- **Edit Product** — pre-filled form with all existing values
- **Delete Product** — confirmation modal before permanent deletion
- **Toast Notifications** — success/error feedback on every action
- **Collapsible Sidebar** — responsive layout with hamburger toggle
- Powered by **Angular Signals** (`signal()`, `computed()`) — fully reactive, zero NgRx

---

## 📁 Project Structure

```
src/app/
├── components/          # Shared layout components (navbar, footer, hero…)
├── pages/
│   ├── home/            # Landing page
│   ├── about/           # About Swamy VKN
│   ├── store/           # E-commerce store
│   ├── blog/            # Spiritual journal
│   └── admin/           # Admin CRUD panel
├── shared/
│   ├── components/      # Reusable UI (BtnComponent, SectionWrapperComponent)
│   └── models/          # TypeScript interfaces (Product, BlogPost…)
├── data/                # Data services (BlogDataService, StoreDataService)
├── services/            # App services (ScrollReveal, AdminStore)
└── styles/              # _variables.scss (design tokens, mixins)
```

---

## 🎨 Design Tokens

| Token         | Value     |
|---------------|-----------|
| `--forest`    | `#1f3d35` |
| `--sage`      | `#7b9b84` |
| `--beige`     | `#f5f1ea` |
| `--gold`      | `#b08d57` |
| `--gold-light`| `#d4aa72` |

**Fonts:** Cormorant Garamond + DM Sans (Google Fonts)

---

*NARDC · Self Transformation Movement · Swamy VKN · Palakkad, Kerala*
*#swamyvkn #selftransformationmovement #nardc*
