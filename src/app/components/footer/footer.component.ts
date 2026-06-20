import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-left">
          <div class="footer-brand">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            <span>Resume<strong>Craft</strong></span>
          </div>
          <p class="footer-desc">Free resume builder. No sign-up required.</p>
        </div>

        <div class="footer-center">
          <div class="author-card">
            <div class="author-avatar">KG</div>
            <div class="author-info">
              <span class="author-name">kummari Gowtham Kumar</span>
              <a href="mailto:kummarigowthamkumar@gmail.com" class="author-email">kummarigowthamkumar&#64;gmail.com</a>
            </div>
          </div>
        </div>

        <div class="footer-right">
          <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer" class="digital-heroes-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            Built for Digital Heroes
          </a>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2025 ResumeCraft · Built with ❤️ using Angular</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--bg-800);
      border-top: 1px solid var(--border);
      margin-top: auto;
    }

    .footer-inner {
      max-width: 1600px;
      margin: 0 auto;
      padding: 40px 24px;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 32px;
      align-items: center;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
        text-align: center;
      }
    }

    .footer-brand {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 8px;

      svg { color: var(--primary-light); }

      strong { color: var(--primary-light); }
    }

    .footer-desc {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .footer-center {
      display: flex;
      justify-content: center;
    }

    .author-card {
      display: flex;
      align-items: center;
      gap: 12px;
      background: var(--bg-glass);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 12px 16px;
    }

    .author-avatar {
      width: 44px; height: 44px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      font-weight: 700;
      color: white;
      flex-shrink: 0;
    }

    .author-info {
      display: flex;
      flex-direction: column;

      .author-name {
        font-size: 0.9rem;
        font-weight: 700;
        color: var(--text-primary);
      }

      .author-email {
        font-size: 0.78rem;
        color: var(--primary-light);
        text-decoration: none;
        transition: color var(--transition-fast);

        &:hover { color: var(--secondary); }
      }
    }

    .footer-right {
      display: flex;
      justify-content: flex-end;

      @media (max-width: 768px) {
        justify-content: center;
      }
    }

    .digital-heroes-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      background: linear-gradient(135deg, #f59e0b, #f97316);
      color: white;
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 700;
      border-radius: var(--radius-md);
      transition: all var(--transition-base);
      box-shadow: 0 4px 20px rgba(245,158,11,0.3);
      letter-spacing: 0.01em;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 30px rgba(245,158,11,0.4);
      }
    }

    .footer-bottom {
      max-width: 1600px;
      margin: 0 auto;
      padding: 16px 24px;
      border-top: 1px solid var(--border);
      text-align: center;

      p {
        font-size: 0.8rem;
        color: var(--text-muted);
      }
    }
  `]
})
export class FooterComponent {}
