import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeService } from '../../services/resume.service';
import { ResumeData } from '../../models/resume.model';

@Component({
  selector: 'app-resume-preview',
  imports: [CommonModule],
  template: `
    <div class="preview-wrapper">
      <div
        id="resume-preview-content"
        class="resume-document"
        [class]="'template-' + data().template"
        [style.--accent]="data().accentColor"
      >
        <!-- ==================== MODERN TEMPLATE ==================== -->
        <ng-container *ngIf="data().template === 'modern'">
          <!-- Sidebar + Main layout -->
          <div class="modern-layout">
            <!-- Sidebar -->
            <aside class="modern-sidebar" [style.background]="data().accentColor">
              <div class="sidebar-photo-placeholder">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>

              <div class="sidebar-section">
                <h1 class="sidebar-name">{{ data().personalInfo.fullName || 'Your Name' }}</h1>
                <p class="sidebar-title">{{ data().personalInfo.jobTitle || 'Your Job Title' }}</p>
              </div>

              <!-- Contact -->
              <div class="sidebar-section" *ngIf="hasContact()">
                <h3 class="sidebar-heading">Contact</h3>
                <div class="contact-list">
                  <div class="contact-item" *ngIf="data().personalInfo.email">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    <span>{{ data().personalInfo.email }}</span>
                  </div>
                  <div class="contact-item" *ngIf="data().personalInfo.phone">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.93a16 16 0 0 0 6.06 6.06l1.02-.93a2 2 0 0 1 2.12-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <span>{{ data().personalInfo.phone }}</span>
                  </div>
                  <div class="contact-item" *ngIf="data().personalInfo.location">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <span>{{ data().personalInfo.location }}</span>
                  </div>
                  <div class="contact-item" *ngIf="data().personalInfo.linkedin">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                    <span>{{ shortUrl(data().personalInfo.linkedin) }}</span>
                  </div>
                  <div class="contact-item" *ngIf="data().personalInfo.github">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                    <span>{{ shortUrl(data().personalInfo.github) }}</span>
                  </div>
                  <div class="contact-item" *ngIf="data().personalInfo.website">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                    <span>{{ shortUrl(data().personalInfo.website) }}</span>
                  </div>
                </div>
              </div>

              <!-- Skills in sidebar -->
              <div class="sidebar-section" *ngIf="data().skills.length > 0">
                <h3 class="sidebar-heading">Skills</h3>
                <div *ngFor="let category of skillCategories()" class="skill-category-group">
                  <p class="skill-cat-label" *ngIf="category.name">{{ category.name }}</p>
                  <div *ngFor="let skill of category.skills" class="sidebar-skill">
                    <span class="sidebar-skill-name">{{ skill.name }}</span>
                    <div class="sidebar-skill-bar">
                      <div class="sidebar-skill-fill" [style.width]="getSkillWidth(skill.level)"></div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Certifications in sidebar -->
              <div class="sidebar-section" *ngIf="data().certifications.length > 0">
                <h3 class="sidebar-heading">Certifications</h3>
                <div *ngFor="let cert of data().certifications" class="sidebar-cert">
                  <p class="cert-name">{{ cert.name }}</p>
                  <p class="cert-issuer">{{ cert.issuer }}</p>
                </div>
              </div>
            </aside>

            <!-- Main Content -->
            <main class="modern-main">
              <!-- Summary -->
              <section class="resume-section" *ngIf="data().personalInfo.summary">
                <h2 class="section-title modern-title">About Me</h2>
                <p class="summary-text">{{ data().personalInfo.summary }}</p>
              </section>

              <!-- Experience -->
              <section class="resume-section" *ngIf="data().experience.length > 0">
                <h2 class="section-title modern-title">Experience</h2>
                <div *ngFor="let exp of data().experience; let last = last" class="timeline-item" [class.last]="last">
                  <div class="timeline-dot" [style.background]="data().accentColor"></div>
                  <div class="timeline-content">
                    <div class="exp-header">
                      <div>
                        <h3 class="exp-position">{{ exp.position }}</h3>
                        <p class="exp-company">{{ exp.company }} <span *ngIf="exp.location">· {{ exp.location }}</span></p>
                      </div>
                      <span class="exp-dates">{{ formatDate(exp.startDate) }} — {{ exp.current ? 'Present' : formatDate(exp.endDate) }}</span>
                    </div>
                    <div class="exp-description" *ngIf="exp.description">
                      <p *ngFor="let line of splitLines(exp.description)">{{ line }}</p>
                    </div>
                  </div>
                </div>
              </section>

              <!-- Education -->
              <section class="resume-section" *ngIf="data().education.length > 0">
                <h2 class="section-title modern-title">Education</h2>
                <div *ngFor="let edu of data().education" class="edu-item">
                  <div class="edu-header">
                    <div>
                      <h3 class="edu-degree">{{ edu.degree }} <span *ngIf="edu.field">in {{ edu.field }}</span></h3>
                      <p class="edu-institution">{{ edu.institution }}</p>
                    </div>
                    <div class="edu-right">
                      <span class="edu-dates">{{ edu.startDate }} — {{ edu.endDate }}</span>
                      <span class="edu-gpa" *ngIf="edu.gpa">GPA: {{ edu.gpa }}</span>
                    </div>
                  </div>
                  <p class="edu-achievements" *ngIf="edu.achievements">{{ edu.achievements }}</p>
                </div>
              </section>

              <!-- Projects -->
              <section class="resume-section" *ngIf="data().projects.length > 0">
                <h2 class="section-title modern-title">Projects</h2>
                <div *ngFor="let proj of data().projects" class="project-item">
                  <div class="proj-header">
                    <h3 class="proj-name">
                      {{ proj.name }}
                      <a *ngIf="proj.link" [href]="proj.link" class="proj-link" target="_blank">↗</a>
                      <a *ngIf="proj.github" [href]="proj.github" class="proj-link" target="_blank">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                      </a>
                    </h3>
                    <span class="proj-tech" *ngIf="proj.technologies">{{ proj.technologies }}</span>
                  </div>
                  <p class="proj-desc" *ngIf="proj.description">{{ proj.description }}</p>
                </div>
              </section>
            </main>
          </div>
        </ng-container>

        <!-- ==================== CLASSIC TEMPLATE ==================== -->
        <ng-container *ngIf="data().template === 'classic'">
          <div class="classic-layout">
            <header class="classic-header" [style.border-top-color]="data().accentColor">
              <h1 class="classic-name">{{ data().personalInfo.fullName || 'Your Name' }}</h1>
              <p class="classic-title">{{ data().personalInfo.jobTitle || 'Your Title' }}</p>
              <div class="classic-contacts">
                <span *ngIf="data().personalInfo.email">{{ data().personalInfo.email }}</span>
                <span *ngIf="data().personalInfo.phone">{{ data().personalInfo.phone }}</span>
                <span *ngIf="data().personalInfo.location">{{ data().personalInfo.location }}</span>
                <span *ngIf="data().personalInfo.linkedin">{{ shortUrl(data().personalInfo.linkedin) }}</span>
              </div>
            </header>

            <div class="classic-body">
              <section *ngIf="data().personalInfo.summary" class="classic-section">
                <h2 class="classic-section-title" [style.color]="data().accentColor">Professional Summary</h2>
                <div class="classic-divider" [style.background]="data().accentColor"></div>
                <p>{{ data().personalInfo.summary }}</p>
              </section>

              <section *ngIf="data().experience.length > 0" class="classic-section">
                <h2 class="classic-section-title" [style.color]="data().accentColor">Work Experience</h2>
                <div class="classic-divider" [style.background]="data().accentColor"></div>
                <div *ngFor="let exp of data().experience" class="classic-item">
                  <div class="classic-item-header">
                    <div>
                      <h3>{{ exp.position }}</h3>
                      <p class="classic-company">{{ exp.company }} <span *ngIf="exp.location">| {{ exp.location }}</span></p>
                    </div>
                    <span class="classic-dates">{{ formatDate(exp.startDate) }} – {{ exp.current ? 'Present' : formatDate(exp.endDate) }}</span>
                  </div>
                  <div *ngIf="exp.description" class="classic-desc">
                    <p *ngFor="let line of splitLines(exp.description)">{{ line }}</p>
                  </div>
                </div>
              </section>

              <section *ngIf="data().education.length > 0" class="classic-section">
                <h2 class="classic-section-title" [style.color]="data().accentColor">Education</h2>
                <div class="classic-divider" [style.background]="data().accentColor"></div>
                <div *ngFor="let edu of data().education" class="classic-item">
                  <div class="classic-item-header">
                    <div>
                      <h3>{{ edu.degree }} <span *ngIf="edu.field">in {{ edu.field }}</span></h3>
                      <p class="classic-company">{{ edu.institution }}</p>
                    </div>
                    <span class="classic-dates">{{ edu.startDate }} – {{ edu.endDate }}</span>
                  </div>
                  <p *ngIf="edu.gpa" class="classic-desc">GPA: {{ edu.gpa }}</p>
                </div>
              </section>

              <div class="classic-two-col">
                <section *ngIf="data().skills.length > 0" class="classic-section">
                  <h2 class="classic-section-title" [style.color]="data().accentColor">Skills</h2>
                  <div class="classic-divider" [style.background]="data().accentColor"></div>
                  <div class="classic-skills">
                    <span *ngFor="let skill of data().skills" class="classic-skill-tag" [style.border-color]="data().accentColor">
                      {{ skill.name }}
                    </span>
                  </div>
                </section>

                <section *ngIf="data().certifications.length > 0" class="classic-section">
                  <h2 class="classic-section-title" [style.color]="data().accentColor">Certifications</h2>
                  <div class="classic-divider" [style.background]="data().accentColor"></div>
                  <div *ngFor="let cert of data().certifications" class="classic-item">
                    <h3>{{ cert.name }}</h3>
                    <p class="classic-company">{{ cert.issuer }} <span *ngIf="cert.date">| {{ cert.date }}</span></p>
                  </div>
                </section>
              </div>

              <section *ngIf="data().projects.length > 0" class="classic-section">
                <h2 class="classic-section-title" [style.color]="data().accentColor">Projects</h2>
                <div class="classic-divider" [style.background]="data().accentColor"></div>
                <div *ngFor="let proj of data().projects" class="classic-item">
                  <div class="classic-item-header">
                    <h3>{{ proj.name }}</h3>
                    <span class="classic-dates" *ngIf="proj.technologies">{{ proj.technologies }}</span>
                  </div>
                  <p class="classic-desc" *ngIf="proj.description">{{ proj.description }}</p>
                </div>
              </section>
            </div>
          </div>
        </ng-container>

        <!-- ==================== MINIMAL TEMPLATE ==================== -->
        <ng-container *ngIf="data().template === 'minimal'">
          <div class="minimal-layout">
            <header class="minimal-header">
              <div class="minimal-name-block">
                <h1 class="minimal-name">{{ data().personalInfo.fullName || 'Your Name' }}</h1>
                <p class="minimal-title" [style.color]="data().accentColor">{{ data().personalInfo.jobTitle || 'Job Title' }}</p>
              </div>
              <div class="minimal-contacts">
                <a *ngIf="data().personalInfo.email" [href]="'mailto:' + data().personalInfo.email">{{ data().personalInfo.email }}</a>
                <span *ngIf="data().personalInfo.phone">{{ data().personalInfo.phone }}</span>
                <span *ngIf="data().personalInfo.location">{{ data().personalInfo.location }}</span>
                <a *ngIf="data().personalInfo.github" [href]="data().personalInfo.github">{{ shortUrl(data().personalInfo.github) }}</a>
              </div>
            </header>

            <div class="minimal-accent-line" [style.background]="data().accentColor"></div>

            <section *ngIf="data().personalInfo.summary" class="minimal-section">
              <p class="minimal-summary">{{ data().personalInfo.summary }}</p>
            </section>

            <section *ngIf="data().experience.length > 0" class="minimal-section">
              <h2 class="minimal-section-title">Experience</h2>
              <div *ngFor="let exp of data().experience" class="minimal-item">
                <div class="minimal-item-row">
                  <div>
                    <strong>{{ exp.position }}</strong> — {{ exp.company }}
                    <span class="minimal-location" *ngIf="exp.location">, {{ exp.location }}</span>
                  </div>
                  <span class="minimal-date">{{ formatDate(exp.startDate) }} – {{ exp.current ? 'Present' : formatDate(exp.endDate) }}</span>
                </div>
                <div *ngIf="exp.description" class="minimal-desc">
                  <p *ngFor="let line of splitLines(exp.description)">{{ line }}</p>
                </div>
              </div>
            </section>

            <section *ngIf="data().education.length > 0" class="minimal-section">
              <h2 class="minimal-section-title">Education</h2>
              <div *ngFor="let edu of data().education" class="minimal-item">
                <div class="minimal-item-row">
                  <div>
                    <strong>{{ edu.institution }}</strong>
                    <span class="minimal-location" *ngIf="edu.degree"> — {{ edu.degree }}<span *ngIf="edu.field"> in {{ edu.field }}</span></span>
                  </div>
                  <span class="minimal-date">{{ edu.startDate }} – {{ edu.endDate }}</span>
                </div>
                <p *ngIf="edu.gpa" class="minimal-location">GPA: {{ edu.gpa }}</p>
              </div>
            </section>

            <section *ngIf="data().skills.length > 0" class="minimal-section">
              <h2 class="minimal-section-title">Skills</h2>
              <div class="minimal-skills">
                <div *ngFor="let skill of data().skills" class="minimal-skill">
                  <span class="minimal-skill-name">{{ skill.name }}</span>
                  <span class="minimal-skill-level" [style.color]="data().accentColor">{{ skill.level }}</span>
                </div>
              </div>
            </section>

            <section *ngIf="data().projects.length > 0" class="minimal-section">
              <h2 class="minimal-section-title">Projects</h2>
              <div *ngFor="let proj of data().projects" class="minimal-item">
                <div class="minimal-item-row">
                  <strong>{{ proj.name }}</strong>
                  <span class="minimal-date" *ngIf="proj.technologies">{{ proj.technologies }}</span>
                </div>
                <p *ngIf="proj.description" class="minimal-desc">{{ proj.description }}</p>
              </div>
            </section>

            <section *ngIf="data().certifications.length > 0" class="minimal-section">
              <h2 class="minimal-section-title">Certifications</h2>
              <div *ngFor="let cert of data().certifications" class="minimal-item">
                <div class="minimal-item-row">
                  <strong>{{ cert.name }}</strong>
                  <span class="minimal-date" *ngIf="cert.date">{{ cert.date }}</span>
                </div>
                <p class="minimal-location" *ngIf="cert.issuer">{{ cert.issuer }}</p>
              </div>
            </section>
          </div>
        </ng-container>

        <!-- Watermark / Branding -->
        <div class="resume-branding">
          <span>Created with ResumeCraft</span>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div class="preview-empty" *ngIf="!data().personalInfo.fullName && !data().personalInfo.email">
      <div class="empty-illustration">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      </div>
      <h3>Your resume will appear here</h3>
      <p>Start filling in the form on the left to see a live preview of your resume.</p>
    </div>
  `,
  styleUrl: './resume-preview.component.scss'
})
export class ResumePreviewComponent {
  private resumeService = inject(ResumeService);
  data = this.resumeService.resumeData;

  hasContact() {
    const pi = this.data().personalInfo;
    return pi.email || pi.phone || pi.location || pi.linkedin || pi.github || pi.website;
  }

  skillCategories() {
    const skills = this.data().skills;
    const categories: { name: string; skills: typeof skills }[] = [];
    const uncategorized: typeof skills = [];

    skills.forEach(skill => {
      if (skill.category) {
        const existing = categories.find(c => c.name === skill.category);
        if (existing) existing.skills.push(skill);
        else categories.push({ name: skill.category, skills: [skill] });
      } else {
        uncategorized.push(skill);
      }
    });

    if (uncategorized.length > 0) {
      categories.push({ name: '', skills: uncategorized });
    }

    return categories;
  }

  getSkillWidth(level: string): string {
    const map: Record<string, string> = {
      'Beginner': '25%',
      'Intermediate': '50%',
      'Advanced': '75%',
      'Expert': '100%'
    };
    return map[level] || '50%';
  }

  shortUrl(url: string): string {
    if (!url) return '';
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }

  formatDate(date: string): string {
    if (!date) return '';
    try {
      const [year, month] = date.split('-');
      if (!month) return date;
      const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      return `${monthNames[parseInt(month) - 1]} ${year}`;
    } catch {
      return date;
    }
  }

  splitLines(text: string): string[] {
    if (!text) return [];
    return text.split('\n').filter(l => l.trim().length > 0);
  }
}
