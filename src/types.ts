export type Language = 
  | 'javascript'
  | 'typescript'
  | 'python'
  | 'java'
  | 'cpp'
  | 'go'
  | 'rust'
  | 'php'
  | 'ruby'
  | 'csharp'
  | 'swift'
  | 'kotlin';

export type FindingType = 'GOOD' | 'INFO' | 'WARN' | 'ERROR' | 'CRITICAL';

export interface FindingItem {
  type: FindingType | string;
  title: string;
  description: string;
}

export type Severity = 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';

export interface IssueItem {
  id?: string;
  severity: Severity;
  title: string;
  location?: string;
  description: string;
  recommendation: string;
  cwe_or_category?: string;
}

export interface PerformanceIssue {
  id?: string;
  problem: string;
  why_it_matters: string;
  complexity_impact?: string;
  suggested_optimization: string;
}

export interface CodeQualityItem {
  id?: string;
  aspect: 'Readability' | 'Maintainability' | 'Naming' | 'Structure' | 'Best Practices' | string;
  observation: string;
  improvement: string;
}

export interface ChangeExplanation {
  id?: string;
  category: string;
  before_after_summary: string;
  reason: string;
}

export interface ScoreBreakdown {
  security_score: number;
  correctness_score: number;
  performance_score: number;
  maintainability_score: number;
}

export interface ReviewResult {
  code_quality_score?: number;
  security_score?: number;
  performance_score?: number;
  overall_score: number;
  score_breakdown?: ScoreBreakdown;
  summary: string;
  filename?: string;
  findings?: FindingItem[];
  key_strengths?: string[];
  bugs?: IssueItem[];
  security_issues?: IssueItem[];
  performance_issues?: PerformanceIssue[];
  code_quality?: CodeQualityItem[];
  suggestions?: string[];
  improved_code: string;
  changes_made?: ChangeExplanation[];
  metadata?: {
    language: string;
    line_count: number;
    timestamp: string;
    analysis_duration_ms?: number;
  };
}

export interface SampleCode {
  id: string;
  title: string;
  language: Language;
  badge: string;
  flaws_description: string;
  code: string;
}

export interface SavedReview {
  id: string;
  timestamp: number;
  language: Language;
  snippetTitle: string;
  overallScore: number;
  code: string;
  result: ReviewResult;
}

