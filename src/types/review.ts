export interface ReviewFindingItem {
  filename: string;
  line: number;
  title: string;
  description: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  suggestion?: string;
}

export interface ReviewFindings {
  summary: string;
  bugs: ReviewFindingItem[];
  security: ReviewFindingItem[];
  performance: ReviewFindingItem[];
  bestPractices: ReviewFindingItem[];
  suggestions: ReviewFindingItem[];
}
