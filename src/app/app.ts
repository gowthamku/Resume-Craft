import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ResumeFormComponent } from './components/resume-form/resume-form.component';
import { ResumePreviewComponent } from './components/resume-preview/resume-preview.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ResumeService } from './services/resume.service';
import { PdfExportService } from './services/pdf-export.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    ResumeFormComponent,
    ResumePreviewComponent,
    HeaderComponent,
    FooterComponent,
  ],
  template: `
    <div class="app-shell">
      <app-header />

      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-bg">
          <div class="orb orb-1"></div>
          <div class="orb orb-2"></div>
          <div class="orb orb-3"></div>
        </div>
        <div class="hero-content">
          <div class="hero-badge">
            <span class="badge-dot"></span>
            Free · No Sign-up · PDF Download
          </div>
          <h1 class="hero-title">
            Build Your
            <span class="gradient-text">Dream Resume</span>
            in Minutes
          </h1>
          <p class="hero-subtitle">
            Craft professional resumes with live preview, multiple templates, and instant PDF
            export. Completely free — no hidden charges.
          </p>
          <div class="hero-stats">
            <div class="stat">
              <span class="stat-value">3+</span>
              <span class="stat-label">Templates</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-value">Live</span>
              <span class="stat-label">Preview</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-value">PDF</span>
              <span class="stat-label">Export</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-value">Free</span>
              <span class="stat-label">Forever</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Builder Section -->
      <section class="builder-section" id="builder">
        <div class="builder-container">
          <!-- Form Panel -->
          <div class="form-panel">
            <app-resume-form />
          </div>

          <!-- Preview Panel -->
          <div class="preview-panel">
            <div class="preview-sticky">
              <div class="preview-header">
                <h3 class="preview-title">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  Live Preview
                </h3>
                <button class="download-btn" (click)="downloadPdf()" [disabled]="isExporting()">
                  <span *ngIf="!isExporting()">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download PDF
                  </span>
                  <span *ngIf="isExporting()" class="loading-text">
                    <span class="spinner"></span>
                    Generating...
                  </span>
                </button>
              </div>
              <app-resume-preview />
            </div>
          </div>
        </div>
      </section>

      <app-footer />
    </div>
  `,
  styleUrl: './app.scss',
})
export class App {
  private resumeService = inject(ResumeService);
  private pdfService = inject(PdfExportService);

  isExporting = signal(false);

  async downloadPdf() {
    const name = this.resumeService.resumeData().personalInfo.fullName || 'resume';
    this.isExporting.set(true);
    await this.pdfService.exportToPdf(
      'resume-preview-content',
      name.replace(/\s+/g, '-').toLowerCase(),
    );
    this.isExporting.set(false);
  }
}
