/**
 * TypeScript interfaces for the resume analysis JSON response
 */

export interface ResumeAnalysisResponse {
  summary: ResumeSummary;
  detailedAnalysis: DetailedAnalysis;
  overallScores: OverallScores;
}

export interface ResumeSummary {
  candidateSummary: string;
  keySkills: string[];
  experienceLevel: string;
  academicBackground: string;
  strengths: string[];
  areasForImprovement: string[];
  roleAdaptability: string;
}

export interface DetailedAnalysis {
  content: ContentAnalysis;
  format: FormatAnalysis;
  resumeSections: ResumeSectionsAnalysis;
  skills: SkillsAnalysis;
  style: StyleAnalysis;
}

export interface AnalysisSection {
  score: number;
  explanation: string;
  improvements: string[];
  faq: FAQ[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ContentAnalysis {
  readability: AnalysisSection;
  impact: AnalysisSection;
  repetition: AnalysisSection;
  spelling: AnalysisSection;
}

export interface FormatAnalysis {
  fileSize: AnalysisSection;
  documentLength: AnalysisSection;
  sentencesLength: AnalysisSection;
}

export interface ResumeSectionsAnalysis {
  contactInformation: AnalysisSection;
  mandatorySections: AnalysisSection;
  personality: AnalysisSection;
}

export interface SkillsAnalysis {
  hardSkills: AnalysisSection;
  softSkills: AnalysisSection;
}

export interface StyleAnalysis {
  design: AnalysisSection;
  emailAddress: AnalysisSection;
  buzzWords: AnalysisSection;
}

export interface OverallScores {
  total: number;
  content: number;
  format: number;
  resumeSections: number;
  skills: number;
  style: number;
}

/**
 * TypeScript interfaces for the resume analysis JSON response
 */

export interface ResumeAnalysisResponse {
  summary: ResumeSummary
  detailedAnalysis: DetailedAnalysis
  overallScores: OverallScores
}

export interface ResumeSummary {
  candidateSummary: string
  keySkills: string[]
  experienceLevel: string
  academicBackground: string
  strengths: string[]
  areasForImprovement: string[]
  roleAdaptability: string
}

export interface DetailedAnalysis {
  content: {
    readability: AnalysisSection
    impact: AnalysisSection
    repetition: AnalysisSection
    spelling: AnalysisSection
  }
  format: {
    fileSize: AnalysisSection
    documentLength: AnalysisSection
    sentencesLength: AnalysisSection
  }
  resumeSections: {
    contactInformation: AnalysisSection
    mandatorySections: AnalysisSection
    personality: AnalysisSection
  }
  skills: {
    hardSkills: AnalysisSection
    softSkills: AnalysisSection
  }
  style: {
    design: AnalysisSection
    emailAddress: AnalysisSection
    buzzWords: AnalysisSection
  }
}

export interface AnalysisSection {
  score: number
  explanation: string
  improvements: string[]
  faq: FAQ[]
}

export interface FAQ {
  question: string
  answer: string
}

export interface OverallScores {
  total: number
  content: number
  format: number
  resumeSections: number
  skills: number
  style: number
}
