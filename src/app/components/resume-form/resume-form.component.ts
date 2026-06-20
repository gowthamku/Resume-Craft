import {
  Component,
  inject,
  signal,
  OnInit,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  FormArray,
  Validators
} from '@angular/forms';
import { ResumeService } from '../../services/resume.service';
import { Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

interface FormStep {
  id: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-resume-form',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="form-container glass-card">
      <!-- Step Navigation -->
      <div class="step-nav">
        <div
          *ngFor="let step of steps; let i = index"
          class="step-item"
          [class.active]="currentStep() === i"
          [class.completed]="currentStep() > i"
          (click)="goToStep(i)"
        >
          <div class="step-icon">
            <svg *ngIf="currentStep() > i" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span *ngIf="currentStep() <= i">{{ i + 1 }}</span>
          </div>
          <span class="step-label">{{ step.label }}</span>
        </div>
      </div>

      <!-- Progress Bar -->
      <div class="progress-bar">
        <div class="progress-fill" [style.width.%]="progressPercent()"></div>
      </div>

      <!-- Form Content -->
      <form [formGroup]="resumeForm" class="form-body">

        <!-- Step 0: Personal Info -->
        <div class="step-content" *ngIf="currentStep() === 0">
          <div class="step-header">
            <h2>Personal Information</h2>
            <p>Let's start with your basic contact details</p>
          </div>

          <div formGroupName="personalInfo">
            <div class="form-row cols-2">
              <div class="form-group">
                <label>Full Name *</label>
                <input type="text" formControlName="fullName" placeholder="e.g. Gowtham Kumar" />
              </div>
              <div class="form-group">
                <label>Job Title *</label>
                <input type="text" formControlName="jobTitle" placeholder="e.g. Angular Developer" />
              </div>
            </div>

            <div class="form-row cols-2">
              <div class="form-group">
                <label>Email *</label>
                <input type="email" formControlName="email" placeholder="you@example.com" />
              </div>
              <div class="form-group">
                <label>Phone</label>
                <input type="tel" formControlName="phone" placeholder="+91 98765 43210" />
              </div>
            </div>

            <div class="form-group">
              <label>Location</label>
              <input type="text" formControlName="location" placeholder="e.g. Pune, Maharashtra" />
            </div>

            <div class="form-row cols-3">
              <div class="form-group">
                <label>LinkedIn</label>
                <input type="url" formControlName="linkedin" placeholder="linkedin.com/in/..." />
              </div>
              <div class="form-group">
                <label>GitHub</label>
                <input type="url" formControlName="github" placeholder="github.com/..." />
              </div>
              <div class="form-group">
                <label>Portfolio</label>
                <input type="url" formControlName="website" placeholder="yoursite.com" />
              </div>
            </div>

            <div class="form-group">
              <label>Professional Summary</label>
              <textarea formControlName="summary" rows="4" placeholder="A brief summary of your experience, skills, and goals..."></textarea>
            </div>
          </div>
        </div>

        <!-- Step 1: Experience -->
        <div class="step-content" *ngIf="currentStep() === 1">
          <div class="step-header">
            <h2>Work Experience</h2>
            <p>Add your professional experience</p>
          </div>

          <div formArrayName="experience">
            <div
              *ngFor="let exp of experienceArray.controls; let i = index"
              [formGroupName]="i"
              class="form-section-item"
            >
              <div class="section-item-header">
                <span class="section-item-title">
                  {{ exp.get('company')?.value || 'Experience ' + (i + 1) }}
                </span>
                <button type="button" class="btn btn-danger btn-sm btn-icon" (click)="removeExperience(i)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </div>

              <div class="form-row cols-2">
                <div class="form-group">
                  <label>Company *</label>
                  <input type="text" formControlName="company" placeholder="Company Name" />
                </div>
                <div class="form-group">
                  <label>Position *</label>
                  <input type="text" formControlName="position" placeholder="Job Title" />
                </div>
              </div>

              <div class="form-row cols-3">
                <div class="form-group">
                  <label>Start Date</label>
                  <input type="month" formControlName="startDate" />
                </div>
                <div class="form-group">
                  <label>End Date</label>
                  <input type="month" formControlName="endDate" [disabled]="exp.get('current')?.value" />
                </div>
                <div class="form-group">
                  <label>&nbsp;</label>
                  <label class="checkbox-label">
                    <input type="checkbox" formControlName="current" />
                    <span>Currently Working</span>
                  </label>
                </div>
              </div>

              <div class="form-group">
                <label>Location</label>
                <input type="text" formControlName="location" placeholder="City, Country" />
              </div>

              <div class="form-group">
                <label>Description</label>
                <textarea formControlName="description" rows="3" placeholder="• Key achievements and responsibilities&#10;• Use bullet points for clarity&#10;• Quantify results where possible"></textarea>
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-secondary add-btn" (click)="addExperience()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            Add Experience
          </button>
        </div>

        <!-- Step 2: Education -->
        <div class="step-content" *ngIf="currentStep() === 2">
          <div class="step-header">
            <h2>Education</h2>
            <p>Your academic background</p>
          </div>

          <div formArrayName="education">
            <div
              *ngFor="let edu of educationArray.controls; let i = index"
              [formGroupName]="i"
              class="form-section-item"
            >
              <div class="section-item-header">
                <span class="section-item-title">
                  {{ edu.get('institution')?.value || 'Education ' + (i + 1) }}
                </span>
                <button type="button" class="btn btn-danger btn-sm btn-icon" (click)="removeEducation(i)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </div>

              <div class="form-group">
                <label>Institution *</label>
                <input type="text" formControlName="institution" placeholder="University/College Name" />
              </div>

              <div class="form-row cols-2">
                <div class="form-group">
                  <label>Degree</label>
                  <input type="text" formControlName="degree" placeholder="e.g. B.E., B.Tech" />
                </div>
                <div class="form-group">
                  <label>Field of Study</label>
                  <input type="text" formControlName="field" placeholder="e.g. Computer Engineering" />
                </div>
              </div>

              <div class="form-row cols-3">
                <div class="form-group">
                  <label>Start Year</label>
                  <input type="number" formControlName="startDate" placeholder="2019" min="1990" max="2030" />
                </div>
                <div class="form-group">
                  <label>End Year</label>
                  <input type="number" formControlName="endDate" placeholder="2023" min="1990" max="2030" />
                </div>
                <div class="form-group">
                  <label>GPA / %</label>
                  <input type="text" formControlName="gpa" placeholder="8.5 / 85%" />
                </div>
              </div>

              <div class="form-group">
                <label>Achievements</label>
                <textarea formControlName="achievements" rows="2" placeholder="Dean's List, Scholarship, etc."></textarea>
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-secondary add-btn" (click)="addEducation()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            Add Education
          </button>
        </div>

        <!-- Step 3: Skills -->
        <div class="step-content" *ngIf="currentStep() === 3">
          <div class="step-header">
            <h2>Skills</h2>
            <p>Showcase your technical and soft skills</p>
          </div>

          <div formArrayName="skills">
            <div
              *ngFor="let skill of skillsArray.controls; let i = index"
              [formGroupName]="i"
              class="skill-row"
            >
              <div class="form-group skill-name">
                <input type="text" formControlName="name" placeholder="e.g. Angular" />
              </div>
              <div class="form-group skill-category">
                <input type="text" formControlName="category" placeholder="Category (e.g. Frontend)" />
              </div>
              <div class="form-group skill-level">
                <select formControlName="level">
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>
              <button type="button" class="btn btn-danger btn-sm btn-icon" (click)="removeSkill(i)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>

          <button type="button" class="btn btn-secondary add-btn" (click)="addSkill()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            Add Skill
          </button>

          <!-- Quick add common skills -->
          <div class="quick-skills">
            <p class="quick-skills-label">Quick add:</p>
            <div class="quick-skills-list">
              <button type="button" class="quick-skill-btn" *ngFor="let qs of quickSkills" (click)="addQuickSkill(qs)">
                {{ qs }}
              </button>
            </div>
          </div>
        </div>

        <!-- Step 4: Projects -->
        <div class="step-content" *ngIf="currentStep() === 4">
          <div class="step-header">
            <h2>Projects</h2>
            <p>Highlight your best work</p>
          </div>

          <div formArrayName="projects">
            <div
              *ngFor="let proj of projectsArray.controls; let i = index"
              [formGroupName]="i"
              class="form-section-item"
            >
              <div class="section-item-header">
                <span class="section-item-title">
                  {{ proj.get('name')?.value || 'Project ' + (i + 1) }}
                </span>
                <button type="button" class="btn btn-danger btn-sm btn-icon" (click)="removeProject(i)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </div>

              <div class="form-row cols-2">
                <div class="form-group">
                  <label>Project Name *</label>
                  <input type="text" formControlName="name" placeholder="My Awesome Project" />
                </div>
                <div class="form-group">
                  <label>Technologies Used</label>
                  <input type="text" formControlName="technologies" placeholder="Angular, Node.js, MongoDB" />
                </div>
              </div>

              <div class="form-row cols-2">
                <div class="form-group">
                  <label>Live Link</label>
                  <input type="url" formControlName="link" placeholder="https://myproject.vercel.app" />
                </div>
                <div class="form-group">
                  <label>GitHub Link</label>
                  <input type="url" formControlName="github" placeholder="https://github.com/..." />
                </div>
              </div>

              <div class="form-group">
                <label>Description</label>
                <textarea formControlName="description" rows="3" placeholder="What this project does, your role, and key achievements..."></textarea>
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-secondary add-btn" (click)="addProject()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            Add Project
          </button>
        </div>

        <!-- Step 5: Certifications -->
        <div class="step-content" *ngIf="currentStep() === 5">
          <div class="step-header">
            <h2>Certifications</h2>
            <p>Add your professional certifications</p>
          </div>

          <div formArrayName="certifications">
            <div
              *ngFor="let cert of certificationsArray.controls; let i = index"
              [formGroupName]="i"
              class="form-section-item"
            >
              <div class="section-item-header">
                <span class="section-item-title">
                  {{ cert.get('name')?.value || 'Certification ' + (i + 1) }}
                </span>
                <button type="button" class="btn btn-danger btn-sm btn-icon" (click)="removeCertification(i)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </div>

              <div class="form-row cols-2">
                <div class="form-group">
                  <label>Certification Name *</label>
                  <input type="text" formControlName="name" placeholder="e.g. AWS Solutions Architect" />
                </div>
                <div class="form-group">
                  <label>Issuing Organization</label>
                  <input type="text" formControlName="issuer" placeholder="e.g. Amazon Web Services" />
                </div>
              </div>

              <div class="form-row cols-2">
                <div class="form-group">
                  <label>Issue Date</label>
                  <input type="month" formControlName="date" />
                </div>
                <div class="form-group">
                  <label>Credential ID</label>
                  <input type="text" formControlName="credentialId" placeholder="Optional" />
                </div>
              </div>

              <div class="form-group">
                <label>Credential Link</label>
                <input type="url" formControlName="link" placeholder="https://..." />
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-secondary add-btn" (click)="addCertification()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            Add Certification
          </button>
        </div>

        <!-- Step 6: Settings -->
        <div class="step-content" *ngIf="currentStep() === 6">
          <div class="step-header">
            <h2>Resume Settings</h2>
            <p>Customize the look of your resume</p>
          </div>

          <div class="settings-section">
            <h3 class="settings-subtitle">Template</h3>
            <div class="template-grid">
              <div
                *ngFor="let tmpl of templates"
                class="template-card"
                [class.selected]="resumeForm.get('template')?.value === tmpl.id"
                (click)="selectTemplate(tmpl.id)"
              >
                <div class="template-preview" [ngStyle]="{'background': tmpl.preview}">
                  <div class="tmpl-header"></div>
                  <div class="tmpl-line"></div>
                  <div class="tmpl-line short"></div>
                  <div class="tmpl-line"></div>
                  <div class="tmpl-line short"></div>
                </div>
                <span class="template-name">{{ tmpl.label }}</span>
              </div>
            </div>
          </div>

          <div class="settings-section">
            <h3 class="settings-subtitle">Accent Color</h3>
            <div class="color-grid">
              <button
                *ngFor="let color of accentColors"
                type="button"
                class="color-btn"
                [class.selected]="resumeForm.get('accentColor')?.value === color.value"
                [style.background]="color.value"
                [title]="color.label"
                (click)="selectColor(color.value)"
              ></button>
            </div>
          </div>

          <div class="finalize-section">
            <div class="finalize-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <h3>Ready to Download?</h3>
              <p>Click "Download PDF" in the preview panel to export your resume.</p>
            </div>
          </div>
        </div>

      </form>

      <!-- Navigation Buttons -->
      <div class="form-nav">
        <button
          type="button"
          class="btn btn-secondary"
          (click)="prevStep()"
          [disabled]="currentStep() === 0"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
          Previous
        </button>

        <span class="step-counter">{{ currentStep() + 1 }} / {{ steps.length }}</span>

        <button
          type="button"
          class="btn btn-primary"
          (click)="nextStep()"
          [disabled]="currentStep() === steps.length - 1"
        >
          {{ currentStep() === steps.length - 2 ? 'Finish' : 'Next' }}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    </div>
  `,
  styleUrl: './resume-form.component.scss'
})
export class ResumeFormComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private resumeService = inject(ResumeService);
  private sub: Subscription = new Subscription();

  currentStep = this.resumeService.currentStep;

  steps: FormStep[] = [
    { id: 'personal', label: 'Personal', icon: '👤' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'certifications', label: 'Certs', icon: '🏆' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  quickSkills = ['Angular', 'TypeScript', 'JavaScript', 'React', 'Node.js', 'Python', 'HTML/CSS', 'Git', 'REST API', 'SQL'];

  templates = [
    { id: 'modern', label: 'Modern', preview: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 40%, #fff 40%)' },
    { id: 'classic', label: 'Classic', preview: 'linear-gradient(135deg, #1e293b 0%, #1e293b 40%, #fff 40%)' },
    { id: 'minimal', label: 'Minimal', preview: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)' },
  ];

  accentColors = [
    { label: 'Indigo', value: '#6366f1' },
    { label: 'Violet', value: '#8b5cf6' },
    { label: 'Cyan', value: '#06b6d4' },
    { label: 'Emerald', value: '#10b981' },
    { label: 'Rose', value: '#f43f5e' },
    { label: 'Amber', value: '#f59e0b' },
    { label: 'Blue', value: '#3b82f6' },
    { label: 'Slate', value: '#475569' },
  ];

  resumeForm!: FormGroup;

  get personalInfo() { return this.resumeForm.get('personalInfo') as FormGroup; }
  get experienceArray() { return this.resumeForm.get('experience') as FormArray; }
  get educationArray() { return this.resumeForm.get('education') as FormArray; }
  get skillsArray() { return this.resumeForm.get('skills') as FormArray; }
  get projectsArray() { return this.resumeForm.get('projects') as FormArray; }
  get certificationsArray() { return this.resumeForm.get('certifications') as FormArray; }

  progressPercent() {
    return ((this.currentStep() + 1) / this.steps.length) * 100;
  }

  ngOnInit() {
    const saved = this.resumeService.resumeData();
    this.resumeForm = this.fb.group({
      personalInfo: this.fb.group({
        fullName: [saved.personalInfo.fullName, Validators.required],
        jobTitle: [saved.personalInfo.jobTitle],
        email: [saved.personalInfo.email, [Validators.required, Validators.email]],
        phone: [saved.personalInfo.phone],
        location: [saved.personalInfo.location],
        linkedin: [saved.personalInfo.linkedin],
        github: [saved.personalInfo.github],
        website: [saved.personalInfo.website],
        summary: [saved.personalInfo.summary],
      }),
      experience: this.fb.array(saved.experience.map(e => this.createExperienceGroup(e))),
      education: this.fb.array(saved.education.map(e => this.createEducationGroup(e))),
      skills: this.fb.array(saved.skills.map(s => this.createSkillGroup(s))),
      projects: this.fb.array(saved.projects.map(p => this.createProjectGroup(p))),
      certifications: this.fb.array(saved.certifications.map(c => this.createCertificationGroup(c))),
      template: [saved.template],
      accentColor: [saved.accentColor],
    });

    // Sync form changes to service with debounce
    this.sub.add(
      this.resumeForm.valueChanges.pipe(debounceTime(300)).subscribe(val => {
        this.resumeService.resumeData.set({
          personalInfo: val.personalInfo,
          experience: val.experience || [],
          education: val.education || [],
          skills: val.skills || [],
          projects: val.projects || [],
          certifications: val.certifications || [],
          template: val.template,
          accentColor: val.accentColor,
        });
      })
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  private createExperienceGroup(e: any = {}) {
    return this.fb.group({
      company: [e.company || ''],
      position: [e.position || ''],
      startDate: [e.startDate || ''],
      endDate: [e.endDate || ''],
      current: [e.current || false],
      location: [e.location || ''],
      description: [e.description || ''],
    });
  }

  private createEducationGroup(e: any = {}) {
    return this.fb.group({
      institution: [e.institution || ''],
      degree: [e.degree || ''],
      field: [e.field || ''],
      startDate: [e.startDate || ''],
      endDate: [e.endDate || ''],
      gpa: [e.gpa || ''],
      achievements: [e.achievements || ''],
    });
  }

  private createSkillGroup(s: any = {}) {
    return this.fb.group({
      name: [s.name || ''],
      level: [s.level || 'Intermediate'],
      category: [s.category || ''],
    });
  }

  private createProjectGroup(p: any = {}) {
    return this.fb.group({
      name: [p.name || ''],
      description: [p.description || ''],
      technologies: [p.technologies || ''],
      link: [p.link || ''],
      github: [p.github || ''],
      startDate: [p.startDate || ''],
      endDate: [p.endDate || ''],
    });
  }

  private createCertificationGroup(c: any = {}) {
    return this.fb.group({
      name: [c.name || ''],
      issuer: [c.issuer || ''],
      date: [c.date || ''],
      credentialId: [c.credentialId || ''],
      link: [c.link || ''],
    });
  }

  addExperience() { this.experienceArray.push(this.createExperienceGroup()); }
  removeExperience(i: number) { this.experienceArray.removeAt(i); }

  addEducation() { this.educationArray.push(this.createEducationGroup()); }
  removeEducation(i: number) { this.educationArray.removeAt(i); }

  addSkill() { this.skillsArray.push(this.createSkillGroup()); }
  removeSkill(i: number) { this.skillsArray.removeAt(i); }
  addQuickSkill(name: string) {
    if (!this.skillsArray.controls.find(c => c.get('name')?.value === name)) {
      this.skillsArray.push(this.createSkillGroup({ name, level: 'Intermediate' }));
    }
  }

  addProject() { this.projectsArray.push(this.createProjectGroup()); }
  removeProject(i: number) { this.projectsArray.removeAt(i); }

  addCertification() { this.certificationsArray.push(this.createCertificationGroup()); }
  removeCertification(i: number) { this.certificationsArray.removeAt(i); }

  selectTemplate(id: string) { this.resumeForm.patchValue({ template: id }); }
  selectColor(color: string) { this.resumeForm.patchValue({ accentColor: color }); }

  goToStep(i: number) { this.currentStep.set(i); }
  nextStep() { if (this.currentStep() < this.steps.length - 1) this.currentStep.update(s => s + 1); }
  prevStep() { if (this.currentStep() > 0) this.currentStep.update(s => s - 1); }
}
