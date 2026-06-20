import { Injectable, signal, computed } from '@angular/core';
import { ResumeData, defaultResumeData } from '../models/resume.model';

@Injectable({
  providedIn: 'root'
})
export class ResumeService {
  private readonly STORAGE_KEY = 'resume-craft-data';

  resumeData = signal<ResumeData>(this.loadFromStorage());
  currentStep = signal<number>(0);

  updatePersonalInfo(info: Partial<ResumeData['personalInfo']>) {
    this.resumeData.update(data => ({
      ...data,
      personalInfo: { ...data.personalInfo, ...info }
    }));
    this.saveToStorage();
  }

  updateExperience(experience: ResumeData['experience']) {
    this.resumeData.update(data => ({ ...data, experience }));
    this.saveToStorage();
  }

  updateEducation(education: ResumeData['education']) {
    this.resumeData.update(data => ({ ...data, education }));
    this.saveToStorage();
  }

  updateSkills(skills: ResumeData['skills']) {
    this.resumeData.update(data => ({ ...data, skills }));
    this.saveToStorage();
  }

  updateProjects(projects: ResumeData['projects']) {
    this.resumeData.update(data => ({ ...data, projects }));
    this.saveToStorage();
  }

  updateCertifications(certifications: ResumeData['certifications']) {
    this.resumeData.update(data => ({ ...data, certifications }));
    this.saveToStorage();
  }

  updateTemplate(template: ResumeData['template']) {
    this.resumeData.update(data => ({ ...data, template }));
    this.saveToStorage();
  }

  updateAccentColor(color: string) {
    this.resumeData.update(data => ({ ...data, accentColor: color }));
    this.saveToStorage();
  }

  resetData() {
    this.resumeData.set({ ...defaultResumeData });
    localStorage.removeItem(this.STORAGE_KEY);
  }

  private saveToStorage() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.resumeData()));
    } catch (e) {
      console.warn('Could not save to localStorage');
    }
  }

  private loadFromStorage(): ResumeData {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return { ...defaultResumeData, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn('Could not load from localStorage');
    }
    return { ...defaultResumeData };
  }
}
