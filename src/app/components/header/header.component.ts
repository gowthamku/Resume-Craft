import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  template: `
    <header class="header">
      <div class="header-inner">
        <a class="logo" href="/">
          <div class="logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
          <span class="logo-text">Resume<span class="logo-accent">Craft</span></span>
        </a>

        <nav class="nav">
          <a href="#builder" class="nav-link" (click)="goToBuilder($event)">Builder</a>
          <a href="#templates" class="nav-link" (click)="goToTemplates($event)">Templates</a>
          <a href="https://digitalheroesco.com" target="_blank" class="nav-cta">
            Built for Digital Heroes
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      background: rgba(10,10,15,0.85);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
      height: 64px;
    }

    .header-inner {
      max-width: 1600px;
      margin: 0 auto;
      padding: 0 24px;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--text-primary);

      &-icon {
        width: 38px; height: 38px;
        background: linear-gradient(135deg, var(--primary), var(--primary-dark));
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(99,102,241,0.3);
      }

      &-text {
        font-size: 1.2rem;
        font-weight: 800;
        letter-spacing: -0.02em;
      }

      &-accent {
        color: var(--primary-light);
      }
    }

    .nav {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .nav-link {
      padding: 8px 16px;
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      border-radius: var(--radius-sm);
      transition: all var(--transition-fast);

      &:hover {
        color: var(--text-primary);
        background: var(--bg-glass);
      }
    }

    .nav-cta {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      background: linear-gradient(135deg, var(--primary), var(--primary-dark));
      color: white;
      text-decoration: none;
      font-size: 0.8rem;
      font-weight: 600;
      border-radius: var(--radius-sm);
      transition: all var(--transition-base);
      box-shadow: 0 4px 12px rgba(99,102,241,0.25);

      &:hover {
        transform: translateY(-1px);
        box-shadow: 0 6px 18px rgba(99,102,241,0.35);
      }
    }

    @media (max-width: 600px) {
      .nav-link { display: none; }
    }
  `]
})
export class HeaderComponent {
  private resumeService = inject(ResumeService);

  goToBuilder(event: Event) {
    event.preventDefault();
    const element = document.getElementById('builder');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  goToTemplates(event: Event) {
    event.preventDefault();
    const element = document.getElementById('builder');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    // Set step to Settings (index 6) where templates are configured
    this.resumeService.currentStep.set(6);
  }
}
