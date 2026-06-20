# 📄 ResumeCraft — Free Online Resume Builder

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel)](https://resume-craft-navy.vercel.app/)
[![Angular](https://img.shields.io/badge/Angular-22.0.0-DD0031?style=for-the-badge&logo=angular)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

ResumeCraft is a high-performance, responsive online resume builder built with **Angular**. It allows developers and professionals to build print-ready resumes with real-time side-by-side previews, multiple design layouts, custom accent colors, and instant PDF download—all with zero sign-up required.

🚀 **Live Application:** [https://resume-craft-navy.vercel.app/](https://resume-craft-navy.vercel.app/)

---

## ✨ Features

- **⚡ Real-Time Live Preview**: Instantly view layout changes, font sizes, and accent color updates side-by-side using Angular's reactive architecture.
- **🎨 Premium Templates**: Switch between **Modern** (with a dedicated sidebar), **Classic** (elegant and corporate), and **Minimal** (clean and modern) layouts in a single click.
- **🌈 Accent Color System**: Choose from 8 curated accent colors to fit your industry theme.
- **📑 Multi-Step Reactive Forms**: 7 logically structured steps (Personal, Experience, Education, Skills, Projects, Certifications, and Settings) with real-time field validation.
- **💾 Automatic Autosave**: Persists all input changes to `localStorage` automatically, so you can close the tab and return to your draft anytime.
- **📥 High-Fidelity PDF Export**: Downloads print-ready PDFs using lazy-loaded dependencies for optimized page load performance.
- **🛠️ Zero Setup / Zero Friction**: No login, no ads, no trackers, and absolutely **₹0 spent**.

---

## 🛠️ Architecture & Tech Decisions

- **Framework**: Built on **Angular** to leverage its robust structure, reusable components, and component styling isolation.
- **State Management (Signals)**: Powered by Angular **Signals** to enable fine-grained reactivity, meaning only modified parts of the preview re-render on user keystrokes.
- **Asset Bundle Optimization**: Heavy third-party libraries like `html2canvas` and `jsPDF` are **lazy-imported dynamically** only when the user clicks the "Download PDF" button, keeping the initial website load size under ~370 KB.
- **Pixel-Perfect Print Layouts**: Responsive preview scaling in the browser combined with a fixed `794px` (A4 standard) virtual canvas during PDF rendering to prevent screen-resolution dependency bugs.

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── components/
│   │   ├── footer/          # Author details & "Built for Digital Heroes" CTA
│   │   ├── header/          # Navigation and theme controllers
│   │   ├── resume-form/     # Multi-step reactive form with validation
│   │   └── resume-preview/  # Live rendering of Modern, Classic, & Minimal templates
│   ├── models/
│   │   └── resume.model.ts  # Typed models for application state
│   ├── services/
│   │   ├── pdf-export.service.ts  # Lazy loading & rendering of PDF
│   │   └── resume.service.ts      # Signal-based store & localStorage sync
│   ├── app.config.ts        # App configuration & routing
│   ├── app.scss             # Top-level shell overrides
│   └── app.ts               # Core app layout assembler
├── index.html               # Semantic markup & SEO tags
└── main.ts                  # Application bootstrap entrypoint
