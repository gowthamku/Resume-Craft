# Resume-Craft — Deployment Guide

## Deploy to Vercel (Free)

### Step 1: Push to GitHub
```bash
git add .
git commit -m "feat: Complete resume builder with 3 templates and PDF export"
git remote add origin https://github.com/YOUR_USERNAME/resume-craft.git
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **New Project** → Import your `resume-craft` repo
3. Configure build settings:
   - **Framework Preset**: Angular
   - **Build Command**: `npx ng build --configuration=production`
   - **Output Directory**: `dist/resume-craft/browser`
4. Click **Deploy**

The `vercel.json` file already handles Angular routing rewrites.

### Step 3: Custom Domain (optional)
Vercel provides a free `.vercel.app` domain automatically.

---

## Local Development
```bash
npm start        # Start dev server at http://localhost:4200
npm run build    # Production build
```

---

## Features
- ✅ Multi-step form (Personal, Experience, Education, Skills, Projects, Certifications)
- ✅ Live resume preview with real-time updates
- ✅ 3 resume templates (Modern, Classic, Minimal)
- ✅ 8 accent color options
- ✅ PDF export (jsPDF + html2canvas)
- ✅ Local storage persistence
- ✅ "Built for Digital Heroes" button
- ✅ Author: kummari Gowtham Kumar | kummarigowthamkumar@gmail.com

Built with Angular 22, deployed on Vercel (free).
