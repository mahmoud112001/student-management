# 🎓 StudentHub — Student Management System

> A production-grade Angular 16 application demonstrating the complete MEARN frontend stack.
> Built as part of the **ITI Full-Stack MEARN Track** (Alexandria, 2026).

![Angular](https://img.shields.io/badge/Angular-16-DD0031?style=flat-square&logo=angular)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-38B2AC?style=flat-square&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5.1-3178C6?style=flat-square&logo=typescript)
![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=flat-square&logo=reactivex)

---

## ✨ Overview

StudentHub is a modern, dashboard-style Angular application for managing student records.
It showcases every key Angular concept in a real-world context while maintaining a polished,
recruiter-ready UI.

**Live functionality:**
- Real-time search + department filtering (no debounce boilerplate — combineLatest + startWith)
- Full CRUD with optimistic UI updates (BehaviorSubject state management)
- Reactive Forms with per-field validation and visual error states
- Grid/Table view toggle
- Delete confirmation modal
- Animated dashboard with stats, GPA bars, and department breakdown

---

## 🧠 Angular Concepts Used (Mandatory Checklist)

| Concept | Where Used |
|---------|-----------|
| **Interpolation** `{{ }}` | Student card names, GPA, department labels |
| **Property Binding** `[attr]` | `[style]`, `[ngClass]`, `[routerLink]`, `[disabled]` |
| **Event Binding** `(event)` | `(click)`, `(ngSubmit)`, `(deleteRequested)` |
| **`*ngIf`** | Loading states, empty states, error messages, delete modal |
| **`*ngFor`** | Student cards, table rows, skill chips, department lists |
| **Angular Routing** | 6 routes: `/`, `/students`, `/students/new`, `/students/:id`, `/students/:id/edit`, `/portfolio` |
| **Services** | `StudentService` — all logic and state centralized |
| **BehaviorSubject** | `_students$`, `_loading$` — reactive in-memory store |
| **Observable** | Every data flow is Observable-based (RxJS) |
| **Async Pipe** | `students$ \| async`, `stats$ \| async`, `loading$ \| async` |
| **@Input** | `StudentCardComponent.student`, `StudentFormComponent.student`, `.loading` |
| **@Output** | `StudentCardComponent.deleteRequested`, `StudentFormComponent.formSubmit`, `.formCancel` |

---

## 🏗️ Architecture

```
src/app/
├── core/
│   ├── models/
│   │   └── student.model.ts       ← Student, StudentFormData, DashboardStats types
│   └── services/
│       └── student.service.ts     ← BehaviorSubject store, CRUD, stats, search
│
├── shared/
│   ├── pipes/
│   │   └── search.pipe.ts         ← SearchPipe (reusable name/email filter)
│   ├── components/
│   │   ├── spinner/               ← Loading indicator
│   │   └── empty-state/           ← No-data UI with optional action
│   └── shared.module.ts           ← Exports all shared pieces
│
├── features/
│   └── students/
│       ├── components/
│       │   ├── student-card/      ← Card UI (uses @Input/@Output)
│       │   └── student-form/      ← Reactive form (create + edit)
│       └── pages/
│           ├── students-list/     ← Grid/table + real-time filter
│           ├── student-detail/    ← GPA bar, skills, info panels
│           └── edit-student/      ← Wraps StudentFormComponent
│
├── layout/
│   ├── navbar/                    ← Sticky nav + mobile hamburger
│   └── footer/                    ← Author credits
│
├── pages/
│   ├── home/                      ← Dashboard (stats, charts, recent)
│   └── portfolio/                 ← Project cards with repo + live links
│
├── app-routing.module.ts
├── app.module.ts
└── app.component.ts
```

### Design Principles Applied
- **DRY** — `StudentFormComponent` handles both create and edit via `@Input() student`
- **KISS** — No NgRx, no overengineering — BehaviorSubject is enough
- **SOLID** — `StudentService` is the single source of truth; components are dumb
- **Observer Pattern** — All state flows through Observables consumed with `async` pipe
- **Facade Pattern** — `StudentService` hides all state complexity from components

---

## 🎨 UI / UX

| Feature | Details |
|---------|---------|
| **Theme** | Dark (surface-950 base) with emerald/teal primary accent |
| **Fonts** | DM Mono (display/headings) + DM Sans (body) |
| **Layout** | CSS Grid + Flexbox, responsive from 375px |
| **Motion** | CSS keyframe animations: fade-in, slide-up, staggered delays |
| **Cards** | Glass-morphism with backdrop-blur, hover glow |
| **Avatar** | Deterministic color from initials (no image upload) |
| **GPA bar** | Animated CSS width transition |
| **Scrollbar** | Custom styled |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Angular CLI 16: `npm install -g @angular/cli@16`

### Installation

```bash
git clone https://github.com/mahmoud112001/student-management
cd student-management
npm install
```

### Development Server

```bash
ng serve
```
Open `http://localhost:4200`

### Production Build

```bash
ng build
```
Output: `dist/student-management/`

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Angular 16 |
| Language | TypeScript 5.1 |
| Styling | Tailwind CSS v3.3 |
| State | RxJS BehaviorSubject |
| Forms | Angular Reactive Forms |
| Routing | Angular Router |
| Build | Angular CLI + Webpack |

---

## 🔮 Future Improvements

- [ ] Add `HttpClient` + Node.js/Express REST API backend
- [ ] Connect to MongoDB via Mongoose
- [ ] Add JWT authentication (Login/Logout)
- [ ] Lazy-load the Students feature module
- [ ] Add unit tests (Jasmine + Karma)
- [ ] Export students to CSV
- [ ] Pagination for large datasets
- [ ] Dark/Light theme toggle

---

## 👨‍💻 Author

**Mahmoud Awad Saad**
Computer Engineering — AAST University (GPA: 3.247)
ITI Full-Stack MEARN Trainee — Alexandria, Egypt (2026)

- GitHub: [@mahmoud112001](https://github.com/mahmoud112001)
- LinkedIn: [Mahmoud Awad](https://www.linkedin.com/in/mahmoud-awad-795b02203/)
- Portfolio: [JS Game Station](https://mahmoud112001.github.io/Hangman_web_project/landing/index.html)

---

*Built with ♥ and a lot of `ng serve` | ITI MEARN Track · April 2026*
